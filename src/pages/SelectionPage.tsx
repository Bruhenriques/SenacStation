import React,{useState,useEffect} from 'react';
import {View} from 'react-native';
import {ActivityIndicator,Button,Text} from 'react-native-paper';
import {starters,typeNames} from '../data/pokemon';
import {Pokemon} from '../types/game';
import {fetchPokemon} from '../services/pokeapi';
import {capitalize} from '../utils/game';
import Console from '../components/Console';
import PixelScene from '../components/PixelScene';
export default function SelectionPage({onSelect}:{onSelect:(name:string)=>void}){
 const [pokemon,setPokemon]=useState<Pokemon[]>([]);const [selected,setSelected]=useState(0);const [error,setError]=useState('');const [attempt,setAttempt]=useState(0);
 // Carrega os três iniciais através de fetch, mantendo a ordem da seleção.
 useEffect(()=>{let active=true;setError('');Promise.all(starters.map(fetchPokemon)).then(data=>{if(active)setPokemon(data);}).catch(()=>{if(active)setError('Falha na conexão com a PokéAPI.');});return()=>{active=false;};},[attempt]);
 const p=pokemon[selected];const choose=()=>{if(error)setAttempt(n=>n+1);else if(p)onSelect(p.name);};
 return <Console onMove={d=>setSelected(n=>(n+d+starters.length)%starters.length)} onA={choose} onB={()=>setSelected(n=>(n+starters.length-1)%starters.length)} onStart={choose}><Text style={{fontSize:20,fontWeight:'900',textAlign:'center',color:'#304a36'}}>POKÉGOTCHI</Text><Text style={{textAlign:'center',fontSize:12,marginBottom:8}}>ESCOLHA SEU PARCEIRO</Text>{error?<Button onPress={choose}>{error} Tentar novamente</Button>:!p?<ActivityIndicator/>:<><PixelScene pokemon={p}/><Text style={{fontWeight:'bold',textAlign:'center',marginTop:6}}>{capitalize(p.name)} · #{String(p.id).padStart(3,'0')}</Text><Text style={{textAlign:'center',fontSize:12}}>{p.types.map(t=>typeNames[t]||t).join(' / ')} · {p.height/10} m · {p.weight/10} kg</Text><View style={{marginTop:8,borderWidth:2,borderColor:'#526d49',backgroundColor:'#f5f4d9'}}>{pokemon.map((item,i)=><Button key={item.id} compact textColor="#243b32" style={{borderRadius:0,backgroundColor:i===selected?'#b7d18e':'transparent'}} onPress={()=>setSelected(i)}>{i===selected?'▶ ':''}{capitalize(item.name)}</Button>)}</View><Button textColor="#304a36" onPress={choose}>A — Confirmar escolha</Button></>}</Console>;
}
