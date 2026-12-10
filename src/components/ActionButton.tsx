import React from 'react';
import { Button } from 'react-native-paper';
export default function ActionButton({label,icon,color,onPress}:{label:string;icon:string;color:string;onPress:()=>void}){
 return <Button mode="contained" icon={icon} buttonColor={color} textColor="#FFF" style={{flexGrow:1,flexBasis:'45%',borderRadius:14}} contentStyle={{minHeight:48}} onPress={onPress}>{label}</Button>;
}
