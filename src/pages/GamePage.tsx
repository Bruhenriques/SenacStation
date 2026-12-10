import React,{useState,useEffect} from 'react';
import {View} from 'react-native';
import {ActivityIndicator,Button,Text,ProgressBar,Dialog,Portal} from 'react-native-paper';
import {Pokemon,Action} from '../types/game';
import {fetchPokemon} from '../services/pokeapi';
import {act,tick,newGame,mood,XP_TARGET,capitalize} from '../utils/game';
import {typeNames} from '../data/pokemon';
import Console from '../components/Console';
import PixelScene from '../components/PixelScene';
import StatBar from '../components/StatBar';
const actions:{label:string;id:Action}[]=[{label:'Alimentar',id:'feed'},{label:'Brincar',id:'play'},{label:'Dormir',id:'sleep'},{label:'Limpar',id:'clean'},{label:'Treinar',id:'train'}];
export default function GamePage({starter,onReset}:{starter:string;onReset:()=>void}){
 const [game,setGame]=useState(()=>newGame(starter));
 const [pokemon,setPokemon]=useState<Pokemon|null>(null);
 const [error,setError]=useState('');const [attempt,setAttempt]=useState(0);const [confirm,setConfirm]=useState(false);
 const [effect,setEffect]=useState<{action:Action;id:number}|null>(null);
 const perform=(action:Action)=>{if((action==='train'||action==='play')&&game.stats.energy<(action==='train'?15:10)){setGame(g=>act(g,action));return;}setEffect(old=>({action,id:(old?.id??0)+1}));setGame(g=>act(g,action));};
 const [selected,setSelected]=useState(0);
 // O relógio continua durante a navegação; a limpeza evita intervalos duplicados.
 useEffect(()=>{const timer=setInterval(()=>setGame(g=>tick(g)),10000);return()=>clearInterval(timer);},[]);
 // A evolução altera a espécie e dispara uma nova consulta à PokéAPI.
 useEffect(()=>{let active=true;setPokemon(null);setError('');fetchPokemon(game.species).then(p=>{if(active)setPokemon(p);}).catch(()=>{if(active)setError('Falha na PokéAPI.');});return()=>{active=false;};},[game.species,attempt]);
 const execute=()=>{if(error){setAttempt(n=>n+1);return;}perform(actions[selected].id);};
 const s=game.stats;
 return <><Console onMove={d=>{setSelected(n=>(n+d+actions.length)%actions.length);}} onA={execute} onB={()=>setSelected(n=>(n+actions.length-1)%actions.length)} onStart={()=>setConfirm(true)}>
 <View style={{flexDirection:'row',justifyContent:'space-between'}}><Text style={{fontWeight:'900'}}>{capitalize(game.species)}</Text><Text style={{fontWeight:'bold'}}>Nv. {game.level}</Text></View>
 <Text style={{fontSize:11}}>#{pokemon?String(pokemon.id).padStart(3,'0'):'---'} · {pokemon?.types.map(t=>typeNames[t]||t).join(' / ')}</Text>
 <PixelScene effect={effect} pokemon={pokemon?.name===game.species?pokemon:null}/>{error?<Button compact onPress={()=>setAttempt(n=>n+1)}>{error} Tentar novamente</Button>:!pokemon?<ActivityIndicator/>:null}
 <Text style={{fontSize:11,fontWeight:'bold'}}>EXP {game.xp}/{XP_TARGET}</Text><ProgressBar progress={game.xp/XP_TARGET} color="#357b99" style={{height:6,backgroundColor:'#a6b68d'}}/>
 <View style={{borderWidth:2,borderColor:'#526d49',backgroundColor:'#f5f4d9',padding:5,marginVertical:5}}><Text style={{fontWeight:'bold',fontSize:12}}>{mood(s)}</Text><Text accessibilityLiveRegion="polite" style={{fontSize:11}}>{game.notice}</Text></View>
 <View style={{borderWidth:2,borderColor:'#526d49',backgroundColor:'#f5f4d9',padding:4,flexDirection:'row',flexWrap:'wrap'}}>{actions.map((a,i)=><Button key={a.id} compact textColor="#243b32" style={{width:'50%',borderRadius:0,backgroundColor:selected===i?'#b7d18e':'transparent'}} contentStyle={{minHeight:30}} labelStyle={{fontSize:12,marginVertical:4,marginHorizontal:2}} onPress={()=>{setSelected(i);perform(a.id);}}>{selected===i?'▶ ':''}{a.label}</Button>)}</View>
 <View style={{flexDirection:'row',flexWrap:'wrap',gap:6}}>{[{label:'Fome',value:s.hunger,color:'#b96938'},{label:'Felicidade',value:s.happiness,color:'#9b801f'},{label:'Energia',value:s.energy,color:'#3479bd'},{label:'Higiene',value:s.hygiene,color:'#27836d'}].map(a=><View key={a.label} style={{flexBasis:'47%',flexGrow:1}}><StatBar {...a}/></View>)}</View>

 </Console><Portal><Dialog visible={confirm} onDismiss={()=>setConfirm(false)}><Dialog.Title>Recomeçar aventura?</Dialog.Title><Dialog.Content><Text>Seu progresso atual será perdido.</Text></Dialog.Content><Dialog.Actions><Button onPress={()=>setConfirm(false)}>Cancelar</Button><Button onPress={onReset}>Recomeçar</Button></Dialog.Actions></Dialog></Portal></>;
}
