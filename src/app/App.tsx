import { useEffect, useMemo, useState } from 'react';
import { BottomNav } from '../components/BottomNav';
import { FallbackAsset } from '../components/FallbackAsset';
import { TopBar } from '../components/TopBar';
import { gameCatalog } from '../data/gameCatalog';
import { starterPrizes } from '../data/prizes';
import { GoodsMatchGame } from '../games/goods-match/GoodsMatchGame';
import { WaterSortGame } from '../games/water-sort/WaterSortGame';
import { WordCrossGame } from '../games/word-cross/WordCrossGame';
import { resetProfile, loadProfile, saveProfile } from '../systems/save/storage';
import type { PlayerProfile } from '../systems/progression/types';
import type { Screen } from './types';

export function App() {
  const [profile, setProfileState] = useState<PlayerProfile>(() => loadProfile());
  const [screen, setScreen] = useState<Screen>('home');
  const [toast, setToast] = useState('');

  function setProfile(next: PlayerProfile) {
    setProfileState(next);
    saveProfile(next);
    setToast('Progress saved.');
    window.setTimeout(() => setToast(''), 1600);
  }

  useEffect(() => {
    document.documentElement.dataset.comfort = profile.settings.comfortMode;
    document.documentElement.style.setProperty('--font-scale', String(profile.settings.fontScale));
  }, [profile.settings]);

  const currentScreen = useMemo(() => {
    if (screen === 'water-sort') return <WaterSortGame profile={profile} setProfile={setProfile} onBack={() => setScreen('games')} />;
    if (screen === 'word-cross') return <WordCrossGame profile={profile} setProfile={setProfile} onBack={() => setScreen('games')} />;
    if (screen === 'goods-match') return <GoodsMatchGame profile={profile} setProfile={setProfile} onBack={() => setScreen('games')} />;
    if (screen === 'games') return <GamesScreen profile={profile} setScreen={setScreen} />;
    if (screen === 'prizes') return <PrizesScreen profile={profile} setProfile={setProfile} />;
    if (screen === 'settings') return <SettingsScreen profile={profile} setProfile={setProfile} />;
    return <HomeScreen profile={profile} setScreen={setScreen} />;
  }, [screen, profile]);

  return <div className="app-shell">
    {screen !== 'water-sort' && screen !== 'word-cross' && screen !== 'goods-match' && <TopBar profile={profile} title="Porchlight Puzzles" onSettings={() => setScreen('settings')} />}
    {currentScreen}
    {toast && <div className="toast" role="status">{toast}</div>}
    {screen !== 'water-sort' && screen !== 'word-cross' && screen !== 'goods-match' && <BottomNav screen={screen} setScreen={setScreen} />}
  </div>;
}

function HomeScreen({ profile, setScreen }: { profile: PlayerProfile; setScreen: (s: Screen) => void }) {
  const xpGoal = 100 + profile.playerLevel * 25;
  return <main className="screen">
    <section className="hero-card">
      <div><p className="eyebrow">No-rush brain games</p><h2>Welcome back, {profile.playerName}.</h2><p>Pick a cozy puzzle, earn buttons, and unlock small treasures for your prize shelf.</p></div>
      <div className="porchlight-mark" aria-hidden="true">🏮</div>
    </section>
    <section className="panel progress-panel"><div><p className="eyebrow">Player Progress</p><h3>Level {profile.playerLevel}</h3></div><div className="meter"><span style={{ width: `${Math.min(100, (profile.xp / xpGoal) * 100)}%` }} /></div><p>{profile.xp} / {xpGoal} XP toward next level</p></section>
    <section className="featured-card"><p className="eyebrow">Today’s Cozy Pick</p><h2>Garden Dye Bottles</h2><p>Relaxing color sorting with big jars, unlimited time, hints, and undo.</p><button className="primary-button" onClick={() => setScreen('water-sort')}>Continue Playing</button></section>
    <section className="quick-grid"><button onClick={() => setScreen('games')}>🧩<strong>Play a Puzzle</strong><span>Sorting and word games</span></button><button onClick={() => setScreen('word-cross')}>💌<strong>Word Puzzle</strong><span>Postcard Crosswords</span></button><button onClick={() => setScreen('prizes')}>🎁<strong>Prize Shelf</strong><span>Spend cozy buttons</span></button></section>
  </main>;
}

function GamesScreen({ profile, setScreen }: { profile: PlayerProfile; setScreen: (s: Screen) => void }) {
  return <main className="screen"><section className="section-heading"><p className="eyebrow">Game Shelf</p><h2>Choose a cozy game.</h2><p>Everything is playable at your own pace.</p></section><section className="game-card-list">{gameCatalog.map(game => {
    const progress = profile.gameProgress[game.id];
    return <article className="game-card" key={game.id}><FallbackAsset src={game.asset} emoji={game.fallbackEmoji} alt={game.title} className="game-card-art" /><div><span className={`status ${game.status}`}>{game.status === 'playable' ? 'Playable' : game.status === 'prototype' ? 'Prototype' : 'Coming soon'}</span><h3>{game.title}</h3><p>{game.subtitle}</p><p className="small-text">Completed: {progress?.completedLevels.length ?? 0} · Next level: {progress?.unlockedLevel ?? 1}</p><button className="primary-button" onClick={() => setScreen(game.id)}>{game.status === 'coming-soon' ? 'Preview' : 'Open Puzzle'}</button></div></article>;
  })}</section></main>;
}

function PrizesScreen({ profile, setProfile }: { profile: PlayerProfile; setProfile: (p: PlayerProfile) => void }) {
  function unlockPrize(id: string, cost: number) {
    if (profile.unlockedPrizes.includes(id)) return;
    if (profile.buttons < cost) return;
    setProfile({ ...profile, buttons: profile.buttons - cost, unlockedPrizes: [...profile.unlockedPrizes, id] });
  }
  return <main className="screen"><section className="section-heading"><p className="eyebrow">Prize Shelf</p><h2>Spend buttons on cozy unlocks.</h2><p>You have 🧵 {profile.buttons} buttons and 🎟️ {profile.prizeTickets} prize tickets.</p></section><section className="prize-scene"><div className="shelf-line">{profile.unlockedPrizes.map(id => { const prize = starterPrizes.find(p => p.id === id); return <span key={id}>{prize?.fallbackEmoji ?? '🎁'}</span>; })}</div></section><section className="prize-grid">{starterPrizes.map(prize => { const unlocked = profile.unlockedPrizes.includes(prize.id); const affordable = profile.buttons >= prize.costButtons; return <article key={prize.id} className="prize-card"><FallbackAsset src={prize.asset} emoji={prize.fallbackEmoji} alt={prize.name} className="prize-art" /><p className="eyebrow">{prize.tier} · {prize.category}</p><h3>{prize.name}</h3><p>{prize.description}</p><button className={unlocked ? 'secondary-button' : 'primary-button'} disabled={!unlocked && !affordable} onClick={() => unlockPrize(prize.id, prize.costButtons)}>{unlocked ? 'Unlocked' : `Unlock for ${prize.costButtons} 🧵`}</button></article>; })}</section></main>;
}

function SettingsScreen({ profile, setProfile }: { profile: PlayerProfile; setProfile: (p: PlayerProfile) => void }) {
  const settings = profile.settings;
  function patchSettings(patch: Partial<typeof settings>) { setProfile({ ...profile, settings: { ...settings, ...patch } }); }
  function resetAll() { resetProfile(); window.location.reload(); }
  return <main className="screen"><section className="section-heading"><p className="eyebrow">Comfort Settings</p><h2>Make the game easier to see and use.</h2></section><section className="panel settings-list"><label>Comfort Size<select value={settings.comfortMode} onChange={e => patchSettings({ comfortMode: e.target.value as typeof settings.comfortMode, fontScale: e.target.value === 'standard' ? 1 : e.target.value === 'large' ? 1.15 : 1.22 })}><option value="standard">Standard</option><option value="large">Larger Text & Buttons</option><option value="highContrast">High Contrast</option></select></label><label><input type="checkbox" checked={settings.reduceMotion} onChange={e => patchSettings({ reduceMotion: e.target.checked })} /> Reduce motion</label><label><input type="checkbox" checked={settings.soundEnabled} onChange={e => patchSettings({ soundEnabled: e.target.checked })} /> Sound enabled</label><label><input type="checkbox" checked={settings.hapticsEnabled} onChange={e => patchSettings({ hapticsEnabled: e.target.checked })} /> Haptics enabled</label><label><input type="checkbox" checked={settings.confirmMoves} onChange={e => patchSettings({ confirmMoves: e.target.checked })} /> Confirm important moves</label><button className="danger-button" onClick={resetAll}>Reset saved progress</button></section></main>;
}
