import { Action, Game, Stats } from '../types/game';
import { evolutions } from '../data/pokemon';
export const clamp = (n:number) => Math.max(0, Math.min(100,n));
export const capitalize = (s:string) => s.charAt(0).toUpperCase()+s.slice(1);
export const XP_TARGET = 100;
export function newGame(starter:string):Game {
  return {starter,species:starter,level:1,xp:0,stats:{hunger:20,happiness:80,energy:100,hygiene:90},notice:'Sua aventura começou!'};
}
function change(s:Stats, delta:Stats):Stats {
  return {hunger:clamp(s.hunger+delta.hunger), happiness:clamp(s.happiness+delta.happiness), energy:clamp(s.energy+delta.energy), hygiene:clamp(s.hygiene+delta.hygiene)};
}
export function tick(g:Game):Game {
  return {...g,stats:change(g.stats,{hunger:3,happiness:-2,energy:-2,hygiene:-2})};
}
export function mood(s:Stats):string {
  if(s.hunger>=70) return 'Estou com fome!';
  if(s.energy<=30) return 'Estou cansado.';
  if(s.hygiene<=30) return 'Preciso de um banho.';
  if(s.happiness<=30) return 'Estou triste.';
  return 'Estou ótimo!';
}
export function act(g:Game,a:Action):Game {
  if ((a==='train'||a==='play') && g.stats.energy< (a==='train'?15:10)) return {...g,notice:'Energia insuficiente. Preciso dormir!'};
  const rules:Record<Action,{delta:Stats;xp:number;message:string}> = {
    feed:{delta:{hunger:-30,happiness:5,energy:0,hygiene:-2},xp:0,message:'Que delícia!'},
    play:{delta:{hunger:8,happiness:25,energy:-10,hygiene:-5},xp:10,message:'Foi divertido!'},
    sleep:{delta:{hunger:5,happiness:0,energy:40,hygiene:0},xp:0,message:'Estou descansado!'},
    clean:{delta:{hunger:0,happiness:5,energy:0,hygiene:40},xp:0,message:'Estou limpinho!'},
    train:{delta:{hunger:12,happiness:0,energy:-15,hygiene:-8},xp:50,message:'Treino concluído! +50 XP'},
  };
  const r=rules[a]; let xp=g.xp+r.xp, level=g.level, species=g.species, notice=r.message;
  // Preserva a experiência excedente e permite múltiplos níveis se necessário.
  while(xp>=XP_TARGET){xp-=XP_TARGET;level++;notice=`Subiu para o nível ${level}!`;}
  // A cadeia depende do inicial escolhido; o novo nome dispara a consulta à API.
  for(const evolution of evolutions[g.starter] || []) if(level>=evolution.level) species=evolution.name;
  if(species!==g.species) notice+=` ${capitalize(g.species)} evoluiu para ${capitalize(species)}!`;
  return {...g,stats:change(g.stats,r.delta),xp,level,species,notice};
}
