import { defaultAccessibilitySettings } from '../accessibility/types';
import type { PlayerProfile, RewardGrant } from './types';

export const baseGameProgress = {
  'water-sort': { unlockedLevel: 1, completedLevels: [], bestScores: {} },
  'word-cross': { unlockedLevel: 1, completedLevels: [], bestScores: {} },
  'goods-match': { unlockedLevel: 1, completedLevels: [], bestScores: {} },
};

export const createDefaultProfile = (): PlayerProfile => ({
  playerName: 'Friend',
  playerLevel: 1,
  xp: 0,
  stars: 0,
  buttons: 20,
  prizeTickets: 0,
  unlockedPrizes: ['teacup-blue-floral'],
  placedPrizes: {},
  gameProgress: baseGameProgress,
  settings: defaultAccessibilitySettings,
});

export const xpForNextLevel = (level: number) => 100 + level * 25;

export function applyCompletionReward(profile: PlayerProfile, grant: RewardGrant): PlayerProfile {
  const xpByDifficulty = { easy: 25, medium: 40, hard: 60 } as const;
  const starsEarned = grant.difficulty === 'hard' ? 3 : grant.difficulty === 'medium' ? 2 : 1;
  const buttonsEarned = 5 + (grant.hintsUsed === 0 ? 2 : 0) + (grant.bonusCount ?? 0);
  const existing = profile.gameProgress[grant.gameId] ?? { unlockedLevel: 1, completedLevels: [], bestScores: {} };
  const completedSet = new Set(existing.completedLevels);
  completedSet.add(grant.levelId);

  let nextXp = profile.xp + xpByDifficulty[grant.difficulty];
  let nextLevel = profile.playerLevel;
  let nextTickets = profile.prizeTickets;
  while (nextXp >= xpForNextLevel(nextLevel)) {
    nextXp -= xpForNextLevel(nextLevel);
    nextLevel += 1;
    nextTickets += 1;
  }

  return {
    ...profile,
    playerLevel: nextLevel,
    xp: nextXp,
    stars: profile.stars + starsEarned,
    buttons: profile.buttons + buttonsEarned,
    prizeTickets: nextTickets,
    gameProgress: {
      ...profile.gameProgress,
      [grant.gameId]: {
        ...existing,
        unlockedLevel: Math.max(existing.unlockedLevel, grant.levelId + 1),
        completedLevels: Array.from(completedSet).sort((a, b) => a - b),
        lastPlayedLevel: grant.levelId,
        bestScores: {
          ...existing.bestScores,
          [grant.levelId]: {
            completed: true,
            starsEarned,
            buttonsEarned,
            hintsUsed: grant.hintsUsed,
            undosUsed: grant.undosUsed,
            completedAt: new Date().toISOString(),
          },
        },
      },
    },
  };
}
