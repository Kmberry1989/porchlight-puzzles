export interface Prize {
  id: string;
  name: string;
  category: string;
  tier: 'Everyday' | 'Special' | 'Heirloom';
  costButtons: number;
  asset?: string;
  fallbackEmoji: string;
  description: string;
}

export const starterPrizes: Prize[] = [
  { id: 'teacup-blue-floral', name: 'Blue Floral Teacup', category: 'Teacups', tier: 'Everyday', costButtons: 25, asset: '/assets/rewards/teacup-blue-floral.png', fallbackEmoji: '☕', description: 'A tiny cup for the puzzle shelf.' },
  { id: 'quilt-star-sampler', name: 'Star Sampler Quilt', category: 'Quilts', tier: 'Special', costButtons: 60, asset: '/assets/rewards/quilt-star-sampler.png', fallbackEmoji: '🧵', description: 'A soft quilt square with warm colors.' },
  { id: 'porch-geranium', name: 'Porch Geranium', category: 'Plants', tier: 'Everyday', costButtons: 35, asset: '/assets/rewards/porch-geranium.png', fallbackEmoji: '🪴', description: 'A cheerful plant for the porch.' },
  { id: 'sleepy-orange-cat', name: 'Sleepy Orange Cat', category: 'Cats', tier: 'Heirloom', costButtons: 90, asset: '/assets/rewards/sleepy-orange-cat.png', fallbackEmoji: '🐈', description: 'A cozy companion for quiet puzzle time.' },
];
