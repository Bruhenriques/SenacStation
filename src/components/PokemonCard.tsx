import React from 'react';
import { Image, View } from 'react-native';
import { Card, Text, Chip, Button } from 'react-native-paper';
import { Pokemon } from '../types/game';
import { typeColors,typeNames } from '../data/pokemon';
import { styles } from '../styles/theme';
import { capitalize } from '../utils/game';
export default function PokemonCard({pokemon,onSelect}:{pokemon:Pokemon;onSelect?:()=>void}){
 return <Card style={styles.card} mode="elevated"><Card.Content style={{gap:10}}><View style={[styles.row,{justifyContent:'space-between'}]}><Text variant="titleLarge" style={styles.section}>{capitalize(pokemon.name)}</Text><Text style={styles.muted}>#{String(pokemon.id).padStart(3,'0')}</Text></View><View style={{backgroundColor:'#EDF3F7',borderRadius:18}}><Image source={{uri:pokemon.image}} style={styles.image} resizeMode="contain" accessibilityLabel={pokemon.name}/></View><View style={styles.row}>{pokemon.types.map(t=><Chip key={t} style={{backgroundColor:typeColors[t]||'#52647A'}} textStyle={{color:'#FFF'}}>{typeNames[t]||t}</Chip>)}</View><Text style={styles.muted}>Altura: {pokemon.height/10} m • Peso: {pokemon.weight/10} kg</Text>{onSelect&&<Button mode="contained" onPress={onSelect}>Escolher {capitalize(pokemon.name)}</Button>}</Card.Content></Card>;
}
