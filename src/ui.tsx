import {ReactNode,useState} from 'react';
import {Pressable,ScrollView,Text,TextInput,TextInputProps,View,useColorScheme,Button} from 'react-native';
import {CameraView,useCameraPermissions} from 'expo-camera';
export const useColors=()=>{const d=useColorScheme()==='dark';return{bg:d?'#06183A':'#F2F4F8',card:d?'#10275A':'#fff',text:d?'#fff':'#06183A',blue:'#0B6BF2',green:'#178A4C',amber:'#D98200',red:'#D33A2C'}};
export function T({children,size=16,bold,color}:{children:ReactNode;size?:number;bold?:boolean;color?:string}){const c=useColors();return <Text style={{fontSize:size,fontWeight:bold?'700':'400',color:color??c.text}}>{children}</Text>}
export function Screen({children}:{children:ReactNode}){const c=useColors();return <ScrollView style={{backgroundColor:c.bg}} contentContainerStyle={{padding:16,gap:10}} keyboardShouldPersistTaps="handled">{children}</ScrollView>}
export function Card({children}:{children:ReactNode}){const c=useColors();return <View style={{backgroundColor:c.card,borderRadius:16,padding:14,gap:8}}>{children}</View>}
export function Btn({title,onPress,off,color}:{title:string;onPress:()=>void;off?:boolean;color?:string}){const c=useColors();return <Pressable disabled={off} onPress={onPress} style={({pressed})=>({backgroundColor:color??c.blue,opacity:off?0.4:pressed?0.7:1,borderRadius:12,padding:14,alignItems:'center'})}><T bold color="#fff">{title}</T></Pressable>}
export function Input(p:TextInputProps){const c=useColors();return <TextInput placeholderTextColor="#8A93A8" {...p} style={{backgroundColor:c.card,color:c.text,borderRadius:12,padding:14}}/>}
export function Scanner({onCode}:{onCode:(c:string)=>void}){const [perm,ask]=useCameraPermissions();const [ready,setReady]=useState(true);
 if(!perm?.granted)return <Card><T>Camera access is needed to scan. You can also type the code below. If you denied it, enable it in phone Settings.</T><Button title="Allow camera" onPress={ask}/></Card>;
 return <View style={{gap:8}}>{ready?<CameraView style={{height:240,borderRadius:16}} barcodeScannerSettings={{barcodeTypes:['qr','ean13','ean8','upc_a','code128']}} onBarcodeScanned={e=>{setReady(false);onCode(e.data)}}/>:<Btn title="Scan next" onPress={()=>setReady(true)}/>}</View>}
