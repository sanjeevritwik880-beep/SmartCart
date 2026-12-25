import {useState} from 'react';
import {View} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import {products} from '../src/data';
import {totals,useStore} from '../src/store';
import {Btn,Card,Input,Screen,T,useColors} from '../src/ui';
export default function Cart(){const {cart,setQty,budget,setBudget,pay,orders}=useStore();const c=useColors();const [paying,setPaying]=useState(false),[done,setDone]=useState(''),[fail,setFail]=useState(false);
 const t=totals(cart),used=budget?t.total/budget:0,color=used>1?c.red:used>=0.8?c.amber:c.green;const ids=Object.keys(cart).map(Number);
 const order=orders.find(o=>o.id===done);
 if(order)return <Screen><Card><T size={24} bold color={c.green}>✅ Payment successful</T><T>₹{order.total} via {order.method}</T>{order.lines.map(l=><T key={l}>{l}</T>)}<View style={{alignSelf:'center',backgroundColor:'#fff',padding:16}}><QRCode value={order.id} size={200}/></View><T size={13}>Exit code: {order.id}</T></Card><Btn title="Done" onPress={()=>setDone('')}/></Screen>;
 return <Screen><Card><T>Budget (₹)</T><Input keyboardType="number-pad" value={String(budget||'')} onChangeText={v=>setBudget(+v||0)}/>
  <View style={{height:10,backgroundColor:'#8884',borderRadius:5}}><View style={{height:10,borderRadius:5,backgroundColor:color,width:`${Math.min(used,1)*100}%`}}/></View>
  <T color={color}>{used>1?'Over budget':used>=0.8?'80% of budget used':'Within budget'}</T></Card>
 {!ids.length&&<T>Your cart is empty. Scan an item to start.</T>}
 {ids.map(id=>{const p=products[id];const alt=used>=0.8?products.filter(x=>x.cat===p.cat&&x.price<p.price&&x.stock).sort((a,b)=>b.price-a.price)[0]:undefined;return <Card key={id}><T bold>{p.icon} {p.name} · ₹{p.price} × {cart[id]}</T>
  <View style={{flexDirection:'row',gap:8}}><Btn title="−" onPress={()=>setQty(id,cart[id]-1)}/><Btn title="+" off={cart[id]>=p.stock} onPress={()=>setQty(id,cart[id]+1)}/><Btn title="Remove" color={c.red} onPress={()=>setQty(id,0)}/></View>
  {alt&&<Btn title={`Swap for cheaper ${alt.name} (₹${alt.price})`} onPress={()=>{setQty(alt.id,(cart[alt.id]??0)+cart[id]);setQty(id,0)}}/>}</Card>})}
 {!!ids.length&&<Card><T>Subtotal ₹{t.mrp}</T><T color={c.green}>You save ₹{t.save.toFixed(2)}</T><T size={13}>Includes sample 5% GST ₹{t.tax.toFixed(2)}</T><T size={24} bold>Total ₹{t.total}</T>
  {!paying?<Btn title="Checkout" onPress={()=>setPaying(true)}/>:<><T bold>Demo payment. No real money or card details.</T>
  <Btn title={fail?'Mode: simulate failure':'Mode: simulate success'} color={c.amber} onPress={()=>setFail(!fail)}/>
  {['UPI','Visa/Mastercard','RuPay','Net banking','Wallet'].map(m=><Btn key={m} title={`Pay with ${m}`} onPress={()=>{if(fail)return alert('Payment failed. Your cart is saved, try again.');setDone(pay(m));setPaying(false)}}/>)}</>}</Card>}</Screen>}
