import {useState} from 'react';
import {View} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import {products} from '../src/data';
import {useStore} from '../src/store';
import {Btn,Card,Input,Scanner,Screen,T} from '../src/ui';
export default function Profile(){const {orders,verify,login}=useStore();const [view,setView]=useState(''),[code,setCode]=useState(''),[res,setRes]=useState('');
 return <Screen><Btn title="Order history" onPress={()=>setView('orders')}/><Btn title="Staff verify" onPress={()=>setView('staff')}/><Btn title="Demo barcodes" onPress={()=>setView('codes')}/><Btn title="Log out" onPress={()=>login(false)}/>
 {view==='orders'&&(orders.length?orders.map(o=><Card key={o.id}><T bold>₹{o.total} · {o.method}</T><T size={13}>{o.date}{'\n'}{o.lines.join(', ')}{'\n'}{o.id} {o.used?'(used)':''}</T>{!o.used&&<View style={{alignSelf:'center',backgroundColor:'#fff',padding:12}}><QRCode value={o.id} size={160}/></View>}</Card>):<T>No orders yet.</T>)}
 {view==='staff'&&<><Scanner onCode={v=>setRes(verify(v))}/><Input placeholder="Or type exit code" value={code} onChangeText={setCode}/><Btn title="Verify" onPress={()=>setRes(verify(code))}/><T size={20} bold>{res}</T></>}
 {view==='codes'&&products.slice(0,50).map(p=><Card key={p.id}><T bold>{p.name} · {p.code}</T><View style={{alignSelf:'center',backgroundColor:'#fff',padding:12}}><QRCode value={p.code} size={140}/></View></Card>)}</Screen>}
