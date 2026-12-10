import React,{useState} from 'react';
import { StatusBar } from 'react-native';
import { PaperProvider } from 'react-native-paper';
import { SafeAreaProvider,SafeAreaView } from 'react-native-safe-area-context';
import SelectionPage from './src/pages/SelectionPage';
import GamePage from './src/pages/GamePage';
import { theme } from './src/styles/theme';
export default function App(){
 // A escolha controla a tela sem biblioteca de navegação ou hooks adicionais.
 const [starter,setStarter]=useState<string|null>(null);
 return <SafeAreaProvider><PaperProvider theme={theme}><SafeAreaView style={{flex:1,backgroundColor:'#18172a'}}><StatusBar barStyle="light-content"/>{starter?<GamePage starter={starter} onReset={()=>setStarter(null)}/>:<SelectionPage onSelect={setStarter}/>}</SafeAreaView></PaperProvider></SafeAreaProvider>;
}
