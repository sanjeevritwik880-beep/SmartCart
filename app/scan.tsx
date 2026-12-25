import {useState} from 'react';
import * as Haptics from 'expo-haptics';
import {findByCode,Product} from '../src/data';
import {useStore} from '../src/store';
import {Btn,Card,Input,Scanner,Screen,T,useColors} from '../src/ui';
export default function Scan(){const [code,setCode]=useState(''),[p,setP]=useState<Product>(),[msg,setMsg]=useState('');const {cart,setQty}=useStore();const c=useColors();
 const look=(v:string)=>{const f=findByCode(v);setP(f);setMsg(f?'':'Unknown barcode. Check the number and try again.');Haptics.notificationAsync(f?Haptics.NotificationFeedbackType.Success:Haptics.NotificationFeedbackType.Error)};
 return <Screen><Scanner onCode={look}/><Input placeholder="Or type barcode, e.g. 8901000000010" keyboardType="number-pad" value={code} onChangeText={setCode}/><Btn title="Find product" onPress={()=>look(code)}/>
 {!!msg&&<T color={c.red}>{msg}</T>}
 {p&&<Card><T size={22} bold>{p.icon} {p.name}</T><T>₹{p.price} · {p.off?`${p.off}% off`:'No offer'} · Stock {p.stock}</T><T size={13}>In cart: {cart[p.id]??0}</T><Btn title={p.stock?'Add to cart':'Out of stock'} off={!p.stock} onPress={()=>setQty(p.id,(cart[p.id]??0)+1)}/></Card>}</Screen>}
