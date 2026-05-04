export interface WordCrossLevel {
  id: number;
  chapter: string;
  title: string;
  letters: string[];
  requiredWords: string[];
  bonusWords: string[];
  difficulty: 'easy' | 'medium' | 'hard';
}

export const wordCrossLevels: WordCrossLevel[] = [
  { id: 1, chapter: 'Tea Postcards', title: 'Tea Break', letters: ['T', 'E', 'A', 'S'], requiredWords: ['TEA', 'EAT', 'SAT', 'SEA'], bonusWords: ['ATE', 'SET'], difficulty: 'easy' },
  { id: 2, chapter: 'Garden Postcards', title: 'Seed Packet', letters: ['S', 'E', 'E', 'D'], requiredWords: ['SEED', 'SEE', 'DEED'], bonusWords: ['DEE'], difficulty: 'easy' },
  { id: 3, chapter: 'Home Postcards', title: 'Home Notes', letters: ['H', 'O', 'M', 'E'], requiredWords: ['HOME', 'HEM', 'HOE'], bonusWords: ['OH', 'ME'], difficulty: 'easy' },
];
