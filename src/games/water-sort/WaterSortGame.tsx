import { useMemo, useState } from 'react';
import { liquidMeta, waterSortLevels, type LiquidColor } from './levels';
import type { PlayerProfile } from '../../systems/progression/types';
import { applyCompletionReward } from '../../systems/progression/profile';

type Bottles = LiquidColor[][];
interface Props { profile: PlayerProfile; setProfile: (p: PlayerProfile) => void; onBack: () => void; }

function cloneBottles(bottles: Bottles): Bottles { return bottles.map(b => [...b]); }
function topColor(bottle: LiquidColor[]) { return bottle[bottle.length - 1]; }
function isComplete(bottles: Bottles, capacity: number) { return bottles.every(b => b.length === 0 || (b.length === capacity && b.every(c => c === b[0]))); }
function canPour(source: LiquidColor[], dest: LiquidColor[], capacity: number) { return source.length > 0 && dest.length < capacity && (dest.length === 0 || topColor(source) === topColor(dest)); }
function pour(bottles: Bottles, from: number, to: number, capacity: number): Bottles | null {
  if (from === to) return null;
  const next = cloneBottles(bottles);
  const source = next[from];
  const dest = next[to];
  if (!canPour(source, dest, capacity)) return null;
  const color = topColor(source);
  let count = 0;
  for (let i = source.length - 1; i >= 0 && source[i] === color; i--) count++;
  const room = capacity - dest.length;
  const amount = Math.min(count, room);
  for (let i = 0; i < amount; i++) dest.push(source.pop()!);
  return next;
}

export function WaterSortGame({ profile, setProfile, onBack }: Props) {
  const progress = profile.gameProgress['water-sort'];
  const level = waterSortLevels[Math.min((progress.lastPlayedLevel ?? 1) - 1, waterSortLevels.length - 1)] ?? waterSortLevels[0];
  const [levelIndex, setLevelIndex] = useState(level.id - 1);
  const current = waterSortLevels[levelIndex];
  const [bottles, setBottles] = useState<Bottles>(() => cloneBottles(current.bottles));
  const [selected, setSelected] = useState<number | null>(null);
  const [history, setHistory] = useState<Bottles[]>([]);
  const [message, setMessage] = useState('Tap one bottle, then tap where to pour.');
  const [hintsUsed, setHintsUsed] = useState(0);
  const [undosUsed, setUndosUsed] = useState(0);
  const completed = useMemo(() => isComplete(bottles, current.bottleCapacity), [bottles, current.bottleCapacity]);

  function loadLevel(index: number) {
    const next = waterSortLevels[index];
    setLevelIndex(index); setBottles(cloneBottles(next.bottles)); setSelected(null); setHistory([]); setHintsUsed(0); setUndosUsed(0); setMessage('Tap one bottle, then tap where to pour.');
  }

  function handleBottleTap(index: number) {
    if (completed) return;
    if (selected === null) {
      if (bottles[index].length === 0) { setMessage('Choose a bottle with color in it first.'); return; }
      setSelected(index); setMessage('Now choose where to pour.'); return;
    }
    const result = pour(bottles, selected, index, current.bottleCapacity);
    if (!result) { setSelected(null); setMessage('That spot needs a matching color or an empty jar.'); return; }
    setHistory(prev => [...prev, cloneBottles(bottles)]);
    setBottles(result); setSelected(null); setMessage('Nice gentle pour.');
  }

  function completeLevel() {
    const nextProfile = applyCompletionReward(profile, { gameId: 'water-sort', levelId: current.id, difficulty: current.difficulty, hintsUsed, undosUsed });
    setProfile(nextProfile);
    setMessage('That came together beautifully. Rewards added.');
  }

  return <main className="screen game-screen">
    <button className="text-button" onClick={onBack}>← Back to Games</button>
    <section className="panel game-header-card">
      <p className="eyebrow">{current.chapter}</p>
      <h2>{current.title}</h2>
      <p>{message}</p>
      <div className="level-strip">{waterSortLevels.map((l, i) => <button key={l.id} className={i === levelIndex ? 'active tiny-level' : 'tiny-level'} onClick={() => loadLevel(i)}>Level {l.id}</button>)}</div>
    </section>
    <section className="water-board" aria-label="Garden dye bottles">
      {bottles.map((bottle, index) => <button key={index} className={selected === index ? 'bottle selected' : 'bottle'} onClick={() => handleBottleTap(index)} aria-label={`Bottle ${index + 1}`}>
        <div className="bottle-neck" />
        <div className="bottle-glass">
          {Array.from({ length: current.bottleCapacity }).map((_, slot) => {
            const color = bottle[current.bottleCapacity - 1 - slot];
            return <div key={slot} className="liquid-slot">{color && <span className="liquid" style={{ backgroundColor: liquidMeta[color].css, backgroundImage: liquidMeta[color].pattern }} title={liquidMeta[color].label} />}</div>;
          })}
        </div>
      </button>)}
    </section>
    {completed && <section className="panel complete-card"><h2>⭐ Nicely done.</h2><p>Level complete. You earned cozy progress.</p><button className="primary-button" onClick={completeLevel}>Collect Rewards</button>{levelIndex < waterSortLevels.length - 1 && <button className="secondary-button" onClick={() => loadLevel(levelIndex + 1)}>Next Puzzle</button>}</section>}
    <section className="tool-row">
      <button onClick={() => { const last = history.at(-1); if (!last) return; setBottles(last); setHistory(h => h.slice(0, -1)); setUndosUsed(u => u + 1); setMessage('Undone. No rush.'); }}>↩ Undo</button>
      <button onClick={() => { setHintsUsed(h => h + 1); setMessage('Hint: pour colors onto matching colors or into an empty jar.'); }}>💡 Hint</button>
      <button onClick={() => loadLevel(levelIndex)}>🔁 Restart</button>
    </section>
  </main>;
}
