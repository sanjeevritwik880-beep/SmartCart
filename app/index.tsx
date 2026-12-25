import {useState} from 'react';
import {View} from 'react-native';
import {products} from '../src/data';
import {useStore} from '../src/store';
import {Btn,Card,Input,Screen,T,useColors} from '../src/ui';
export default function Home(){const [q,setQ]=useState('');const {cart,list,setQty,toggleList}=useStore();const c=useColors();
 return <Screen><Input placeholder="Search products or category" value={q} onChangeText={setQ}/>
 {products.filter(p=>(p.name+p.cat).toLowerCase().includes(q.toLowerCase())).map(p=><Card key={p.id}>
  <T bold>{p.icon} {p.name}  ₹{p.price}</T><T size={13}>{p.weight} · Aisle {p.aisle}, shelf {p.shelf}{p.off?` · ${p.off}% off`:''}</T>
  {p.expiryDays<=5&&<T size={13} color={c.amber}>Expires in {p.expiryDays} days</T>}
  <View style={{flexDirection:'row',gap:8}}><Btn title={p.stock?'Add to cart':'Out of stock'} off={!p.stock} onPress={()=>setQty(p.id,(cart[p.id]??0)+1)}/><Btn title={list.includes(p.id)?'Remove from list':'Add to list'} onPress={()=>toggleList(p.id)}/></View></Card>)}</Screen>}
