import React from 'react';
import { View } from 'react-native';
import { ProgressBar, Text } from 'react-native-paper';
export default function StatBar({label,value,color}:{label:string;value:number;color:string}){
 return <View style={{gap:2,marginBottom:1}}><View style={{flexDirection:'row',justifyContent:'space-between'}}><Text variant="labelSmall">{label}</Text><Text variant="labelSmall">{value}/100</Text></View><ProgressBar progress={value/100} color={color} style={{height:6,borderRadius:8,backgroundColor:'#E5EAF0'}}/></View>;
}
