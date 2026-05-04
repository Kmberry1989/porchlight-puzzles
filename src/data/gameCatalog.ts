export interface GameCatalogItem {
  id: 'water-sort' | 'word-cross' | 'goods-match';
  title: string;
  subtitle: string;
  status: 'playable' | 'prototype' | 'coming-soon';
  fallbackEmoji: string;
  asset?: string;
}

export const gameCatalog: GameCatalogItem[] = [
  { id: 'water-sort', title: 'Garden Dye Bottles', subtitle: 'Relaxing color sorting with cozy jars.', status: 'playable', fallbackEmoji: '🫙', asset: '/assets/water-sort/game-card.png' },
  { id: 'word-cross', title: 'Postcard Crosswords', subtitle: 'Connect letters and fill gentle word grids.', status: 'prototype', fallbackEmoji: '💌', asset: '/assets/word-cross/game-card.png' },
  { id: 'goods-match', title: 'Pantry Triple Match', subtitle: 'Tidy shelves by finding three matching objects.', status: 'prototype', fallbackEmoji: '🧺', asset: '/assets/goods-match/game-card.png' },
];
