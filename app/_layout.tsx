import {Tabs} from 'expo-router';
import {Image,Text,View} from 'react-native';
import {useStore} from '../src/store';
import {Btn,T,useColors} from '../src/ui';
const tabs=[['index','Home','🏠'],['list','List','📝'],['scan','Scan','📷'],['cart','Cart','🛒'],['profile','Profile','👤']];
export default function Layout(){const c=useColors(),{user,login,cart}=useStore();const n=Object.keys(cart).length;
 if(!user)return <View style={{flex:1,justifyContent:'center',padding:32,gap:16,backgroundColor:'#fff'}}><Image source={require('../assets/logo.png')} style={{width:'100%',height:300}} resizeMode="contain"/><T color="#06183A">Scan as you shop, pay on your phone and skip the billing queue.</T><Btn title="Continue as guest" onPress={()=>login(true)}/></View>;
 return <Tabs screenOptions={{headerStyle:{backgroundColor:c.card},headerTintColor:c.text,tabBarStyle:{backgroundColor:c.card},tabBarActiveTintColor:c.blue}}>{tabs.map(([name,title,icon])=><Tabs.Screen key={name} name={name} options={{title,tabBarBadge:name==='cart'&&n?n:undefined,tabBarIcon:()=><Text style={{fontSize:name==='scan'?30:20}}>{icon}</Text>}}/>)}</Tabs>}
