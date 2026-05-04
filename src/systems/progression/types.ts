import type { AccessibilitySettings } from '../accessibility/types';

export interface PlayerProfile {
  playerName: string;
  playerLevel: number;
  xp: number;
  stars: number;
  buttons: number;
  prizeTickets: number;
  unlockedPrizes: string[];
  placedPrizes: Record<string, string>;
  gameProgress: Record<string, GameProgress>;
  settings: AccessibilitySettings;
}

export interface GameProgress {
  unlockedLevel: number;
  completedLevels: number[];
  bestScores: Record<number, LevelResult>;
  lastPlayedLevel?: number;
}

export interface LevelResult {
  completed: boolean;
  starsEarned: number;
  buttonsEarned: number;
  hintsUsed: number;
  undosUsed: number;
  completedAt: string;
}

export interface RewardGrant {
  gameId: string;
  levelId: number;
  difficulty: 'easy' | 'medium' | 'hard';
  hintsUsed: number;
  undosUsed: number;
  bonusCount?: number;
}
