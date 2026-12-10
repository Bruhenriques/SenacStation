export const starters = ['bulbasaur', 'charmander', 'squirtle'];
export const evolutions: Record<string, {name: string; level: number}[]> = {
  bulbasaur: [{name:'ivysaur',level:16},{name:'venusaur',level:32}],
  charmander: [{name:'charmeleon',level:16},{name:'charizard',level:36}],
  squirtle: [{name:'wartortle',level:16},{name:'blastoise',level:36}],
};
export const typeNames: Record<string,string> = {grass:'Planta', poison:'Veneno', fire:'Fogo', water:'Água', flying:'Voador'};
export const typeColors: Record<string,string> = {grass:'#39834F', poison:'#8052A5', fire:'#C64B27', water:'#276DB4', flying:'#6665A8'};
