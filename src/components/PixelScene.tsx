import React,{useState,useEffect} from 'react';
import {View,Animated,StyleSheet} from 'react-native';
import {Text} from 'react-native-paper';
import {Pokemon,Action} from '../types/game';
export default function PixelScene({pokemon,effect}:{pokemon:Pokemon|null;effect?:{action:Action;id:number}|null}){
 const [motion]=useState(()=>new Animated.Value(0));
 const [flash]=useState(()=>new Animated.Value(0));
 const [symbol,setSymbol]=useState('');
 useEffect(()=>{const loop=Animated.loop(Animated.sequence([Animated.timing(motion,
    {toValue:-5,duration:650,useNativeDriver:true}),
    Animated.timing(motion,
        {toValue:0,duration:650,useNativeDriver:true})]));
        loop.start();return()=>loop.stop();},[motion]);
 useEffect(()=>{if(!effect)return;
    setSymbol({feed:'♥',play:'★',sleep:'Zzz',clean:'泡 💧',train:'⚡'}[effect.action]);
    flash.setValue(1);const anim=Animated.timing(flash,{toValue:0,duration:1200,useNativeDriver:true});
    anim.start();return()=>anim.stop();},[effect,flash]);
 useEffect(()=>{if(!pokemon)return;
    flash.setValue(1);setSymbol('✦');
    const anim=Animated.timing(flash,{toValue:0,duration:900,useNativeDriver:true});
    anim.start();return()=>anim.stop();},[pokemon,flash]);
 return <View style={s.scene}><View style={s.cloud}/><View style={[s.cloud,{left:100,top:12,width:45}]}/><View style={s.hill}/><View style={[s.hill,{left:'55%',backgroundColor:'#80ad68'}]}/><View style={s.ground}/><View style={s.shadow}/>{pokemon&&<Animated.Image accessibilityLabel={pokemon.name} source={{uri:pokemon.image}} resizeMode="contain" style={[s.sprite,{transform:[{translateY:motion},{scale:flash.interpolate({inputRange:[0,1],outputRange:[1,1.12]})}]}]}/>}<Animated.Text style={{position:'absolute',top:8,left:'65%',fontSize:24,color:'#b92636',fontWeight:'bold',opacity:flash}}>{symbol}</Animated.Text><Text style={s.zone}>ROTA 01</Text></View>}
const s=StyleSheet.create({scene:{height:100,overflow:'hidden',backgroundColor:'#a9d8e3',borderWidth:2,borderColor:'#526d49',alignItems:'center',justifyContent:'center'},cloud:{position:'absolute',left:18,top:20,width:62,height:12,backgroundColor:'#eff8dc'},hill:{position:'absolute',bottom:24,left:-15,width:'65%',height:54,borderTopLeftRadius:60,borderTopRightRadius:60,backgroundColor:'#96c47a'},ground:{position:'absolute',bottom:0,width:'100%',height:34,backgroundColor:'#9fc66b',borderTopWidth:5,borderColor:'#638d49'},shadow:{position:'absolute',bottom:12,width:80,height:13,borderRadius:40,backgroundColor:'#71974e'},sprite:{width:96,height:96},zone:{position:'absolute',top:4,right:5,fontSize:10,fontWeight:'bold',color:'#314e42'}});
