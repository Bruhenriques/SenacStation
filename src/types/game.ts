export interface Pokemon { id: number; name: string; image: string; types: string[]; height: number; weight: number }
export interface Stats { hunger: number; happiness: number; energy: number; hygiene: number }
export type Action = 'feed' | 'play' | 'sleep' | 'clean' | 'train';
export interface Game { starter: string; species: string; level: number; xp: number; stats: Stats; notice: string }
