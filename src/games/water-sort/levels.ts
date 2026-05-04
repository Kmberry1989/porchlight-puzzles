export type LiquidColor = 'rose' | 'mint' | 'lemon' | 'lavender' | 'blueberry' | 'peach' | 'sage' | 'honey';

export interface WaterSortLevel {
  id: number;
  chapter: string;
  title: string;
  bottleCapacity: number;
  bottles: LiquidColor[][];
  difficulty: 'easy' | 'medium' | 'hard';
}

export const liquidMeta: Record<LiquidColor, { label: string; css: string; pattern: string }> = {
  rose: { label: 'Rose', css: '#d95d72', pattern: 'radial-gradient(circle at 20% 20%, rgba(255,255,255,.38) 0 10%, transparent 11%)' },
  mint: { label: 'Mint', css: '#54a88b', pattern: 'repeating-linear-gradient(45deg, transparent 0 8px, rgba(255,255,255,.22) 9px 12px)' },
  lemon: { label: 'Lemon', css: '#e5bd45', pattern: 'repeating-linear-gradient(90deg, transparent 0 10px, rgba(255,255,255,.2) 11px 13px)' },
  lavender: { label: 'Lavender', css: '#9273c6', pattern: 'radial-gradient(circle at 70% 35%, rgba(255,255,255,.32) 0 9%, transparent 10%)' },
  blueberry: { label: 'Blueberry', css: '#567eb8', pattern: 'repeating-linear-gradient(135deg, transparent 0 9px, rgba(255,255,255,.18) 10px 14px)' },
  peach: { label: 'Peach', css: '#e59a6b', pattern: 'radial-gradient(circle at 30% 60%, rgba(255,255,255,.3) 0 8%, transparent 9%)' },
  sage: { label: 'Sage', css: '#8aa66a', pattern: 'repeating-linear-gradient(0deg, transparent 0 12px, rgba(255,255,255,.18) 13px 15px)' },
  honey: { label: 'Honey', css: '#c9872b', pattern: 'repeating-linear-gradient(60deg, transparent 0 8px, rgba(255,255,255,.18) 9px 11px)' },
};

export const waterSortLevels: WaterSortLevel[] = [
  { id: 1, chapter: 'Kitchen Counter', title: 'First Pour', bottleCapacity: 4, difficulty: 'easy', bottles: [['rose', 'mint', 'rose', 'mint'], ['mint', 'rose', 'mint', 'rose'], []] },
  { id: 2, chapter: 'Kitchen Counter', title: 'Lemon & Lavender', bottleCapacity: 4, difficulty: 'easy', bottles: [['lemon', 'lavender', 'lemon', 'lavender'], ['lavender', 'lemon', 'lavender', 'lemon'], []] },
  { id: 3, chapter: 'Kitchen Counter', title: 'Three Little Jars', bottleCapacity: 4, difficulty: 'easy', bottles: [['rose', 'mint', 'lemon', 'rose'], ['mint', 'lemon', 'rose', 'mint'], ['lemon', 'rose', 'mint', 'lemon'], [], []] },
  { id: 4, chapter: 'Garden Bench', title: 'Berry Nice', bottleCapacity: 4, difficulty: 'medium', bottles: [['blueberry', 'peach', 'sage', 'blueberry'], ['peach', 'sage', 'blueberry', 'peach'], ['sage', 'blueberry', 'peach', 'sage'], [], []] },
  { id: 5, chapter: 'Garden Bench', title: 'Honey Afternoon', bottleCapacity: 4, difficulty: 'medium', bottles: [['honey', 'rose', 'mint', 'honey'], ['rose', 'mint', 'honey', 'rose'], ['mint', 'honey', 'rose', 'mint'], [], []] },
];
