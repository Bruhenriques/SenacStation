import React,{useState,useEffect} from 'react';
import {Button,Text} from 'react-native-paper';
import {View} from 'react-native';
import {Asset} from 'expo-asset';
export default function Music(){
 const [audio,setAudio]=useState<HTMLAudioElement|null>(null);
 const [playing,setPlaying]=useState(false);
 const [error,setError]=useState('');
 useEffect(()=>{const a=new Audio(Asset.fromModule(require('../../assets/retro-theme.wav')).uri);a.loop=true;
    a.volume=.35;
    setAudio(a);
    return()=>{a.pause();

    };
},[]);
 const toggle=async()=>{if(!audio)return;
    try{setError('');
        if(playing){audio.pause();setPlaying(false);

        }else{await audio.play();setPlaying(true);

        }}catch{setError('Não foi possível tocar. Tente novamente.');

        }};
 return <View><Button compact mode="outlined" style={{borderColor:'#526d49',borderRadius:4}}
  textColor="#243b32"
   disabled={!audio} 
   onPress={toggle}>{playing?'♫ Música ligada — desligar':'♪ Ligar música 8-bit'}</Button>{!!error&&<Text>{error}</Text>}</View>;
}
