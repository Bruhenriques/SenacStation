import React,{useState,useEffect} from 'react';
import {Button} from 'react-native-paper';
import {createAudioPlayer} from 'expo-audio';
export default function Music(){
 const [player,setPlayer]=useState<ReturnType<typeof createAudioPlayer>|null>(null);
 const [playing,setPlaying]=useState(false);
 
 useEffect(()=>{const p=createAudioPlayer(require('../../assets/retro-theme.wav'));
    p.loop=true;
    p.volume=.35;
    setPlayer(p);return()=>p.remove();},[]);
 return <Button compact mode="outlined" style={{borderColor:'#526d49',borderRadius:4}}
  textColor="#243b32"
   disabled={!player}
    onPress={()=>{if(!player)return;
        if(playing)player.pause();
        else player.play();
        setPlaying(!playing);
    }}>{playing?'♫ Som ligado':'♪ Ligar som'}</Button>;
}
