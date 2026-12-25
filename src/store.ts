import AsyncStorage from '@react-native-async-storage/async-storage';
import {create} from 'zustand';
import {persist,createJSONStorage} from 'zustand/middleware';
import {products} from './data';
export type Order={id:string;date:string;total:number;method:string;lines:string[];used:boolean};
type S={user:boolean;cart:Record<number,number>;list:number[];budget:number;orders:Order[];
 login:(v:boolean)=>void;setQty:(id:number,q:number)=>void;toggleList:(id:number)=>void;setBudget:(b:number)=>void;
 pay:(method:string)=>string;verify:(code:string)=>string};
export const totals=(cart:Record<number,number>)=>{let mrp=0,save=0;
 for(const [id,q] of Object.entries(cart)){const p=products[+id];mrp+=p.price*q;save+=p.price*q*p.off/100}
 const net=mrp-save;return{mrp,save,total:Math.round(net),tax:net*5/105}};
export const useStore=create<S>()(persist((set,get)=>({
 user:false,cart:{},list:[],budget:1000,orders:[],
 login:user=>set({user}),
 setQty:(id,q)=>set(s=>{const cart={...s.cart};const n=Math.min(q,products[id].stock);if(n>0)cart[id]=n;else delete cart[id];return{cart}}),
 toggleList:id=>set(s=>({list:s.list.includes(id)?s.list.filter(x=>x!==id):[...s.list,id]})),
 setBudget:budget=>set({budget}),
 pay:method=>{const {cart,orders}=get();const id='SC-'+Date.now();
  const lines=Object.entries(cart).map(([i,q])=>`${products[+i].name} × ${q}`);
  set({cart:{},orders:[{id,date:new Date().toLocaleString(),total:totals(cart).total,method,lines,used:false},...orders]});return id},
 verify:code=>{const o=get().orders.find(o=>o.id===code.trim());
  if(!o)return '❌ Invalid exit code';if(o.used)return '❌ Code already used';
  set(s=>({orders:s.orders.map(x=>x.id===o.id?{...x,used:true}:x)}));return `✅ Verified: ₹${o.total} paid`}
}),{name:'smartcart',storage:createJSONStorage(()=>AsyncStorage)}));
