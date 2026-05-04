# Porchlight Puzzles

A mobile-first, no-rush casual puzzle collection prototype designed for relaxed play, senior-friendly readability, cozy rewards, and replacement-ready asset production.

## Included Prototype Modules

- **Garden Dye Bottles** — playable color sorting with jars, undo, hints, completion detection, and rewards.
- **Postcard Crosswords** — playable word-connection prototype with required words, bonus words, hints, and rewards.
- **Pantry Triple Match** — playable object-matching prototype with tray clearing and rewards.
- **Prize Shelf** — shared reward screen using buttons and unlockable cozy prizes.
- **Comfort Settings** — larger text/buttons, high contrast, reduced motion flag, sound/haptic toggles.

## Fallback Asset Strategy

The app intentionally references future asset paths such as:

```text
/assets/water-sort/game-card.png
/assets/rewards/teacup-blue-floral.png
```

If those files are missing, the `FallbackAsset` component automatically displays emoji/CSS fallback art instead. This means the game remains playable while you replace placeholder art with final 2D or 3D assets.

Recommended asset folders:

```text
public/assets/shared/
public/assets/water-sort/
public/assets/word-cross/
public/assets/goods-match/
public/assets/rewards/
public/assets/audio/
```

## Install

```bash
npm install
```

## Run

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Suggested Next Steps

1. Replace emoji fallbacks with polished asset files in `public/assets`.
2. Add more Water Sort levels in `src/games/water-sort/levels.ts`.
3. Add real crossword grid positioning to `Postcard Crosswords`.
4. Add saved in-progress level state.
5. Add lightweight sound effects and optional haptics.
6. Deploy to Netlify, Vercel, or GitHub Pages.

## Install Troubleshooting

If `npm install` tries to download from an internal OpenAI/CaaS registry URL, delete the generated lockfile and force npm back to the public registry:

```bash
rm -rf node_modules package-lock.json
npm config set registry https://registry.npmjs.org/
npm cache verify
npm install
```

This repo intentionally includes a local `.npmrc` with the public npm registry so future installs do not use ChatGPT's internal build registry.
