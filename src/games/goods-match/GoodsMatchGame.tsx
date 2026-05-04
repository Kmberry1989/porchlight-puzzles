import { useMemo, useState } from 'react';
import type { PlayerProfile } from '../../systems/progression/types';
import { applyCompletionReward } from '../../systems/progression/profile';

interface Props { profile: PlayerProfile; setProfile: (p: PlayerProfile) => void; onBack: () => void; }
type Good = { id: string; type: string; emoji: string; label: string };
const starterGoods: Good[] = [
  ['tea','☕','Teacup'], ['tea','☕','Teacup'], ['tea','☕','Teacup'],
  ['yarn','🧶','Yarn'], ['yarn','🧶','Yarn'], ['yarn','🧶','Yarn'],
  ['jam','🍓','Jam'], ['jam','🍓','Jam'], ['jam','🍓','Jam'],
  ['seed','🌱','Seeds'], ['seed','🌱','Seeds'], ['seed','🌱','Seeds'],
].map(([type, emoji, label], index) => ({ id: `${type}-${index}`, type, emoji, label }));

export function GoodsMatchGame({ profile, setProfile, onBack }: Props) {
  const [board, setBoard] = useState<Good[]>(starterGoods.sort(() => Math.random() - 0.5));
  const [tray, setTray] = useState<Good[]>([]);
  const [message, setMessage] = useState('Tap cozy objects to place them in the tray. Three of a kind will clear.');
  const completed = board.length === 0 && tray.length === 0;
  const traySize = 7;
  const groupedTray = useMemo(() => tray.reduce<Record<string, number>>((acc, good) => ({ ...acc, [good.type]: (acc[good.type] ?? 0) + 1 }), {}), [tray]);

  function tapGood(good: Good) {
    if (tray.length >= traySize) { setMessage('The tray is full. Restart or clear a match first.'); return; }
    let nextTray = [...tray, good];
    const count = nextTray.filter(item => item.type === good.type).length;
    if (count === 3) { nextTray = nextTray.filter(item => item.type !== good.type); setMessage(`${good.label} matched and tidied away.`); }
    else setMessage('Good choice. Find two more that match.');
    setTray(nextTray); setBoard(board.filter(item => item.id !== good.id));
  }

  function restart() { setBoard([...starterGoods].sort(() => Math.random() - 0.5)); setTray([]); setMessage('Fresh shelf. Take your time.'); }
  function collect() { setProfile(applyCompletionReward(profile, { gameId: 'goods-match', levelId: 1, difficulty: 'easy', hintsUsed: 0, undosUsed: 0 })); setMessage('Your pantry shelf is looking lovely. Rewards added.'); }

  return <main className="screen game-screen pantry-bg">
    <button className="text-button" onClick={onBack}>← Back to Games</button>
    <section className="panel game-header-card"><p className="eyebrow">Kitchen Pantry</p><h2>Pantry Triple Match</h2><p>{message}</p></section>
    <section className="goods-board">{board.map(good => <button key={good.id} className="good-card" onClick={() => tapGood(good)}><span>{good.emoji}</span><strong>{good.label}</strong></button>)}</section>
    <section className="tray"><p className="eyebrow">Tray {tray.length}/{traySize}</p><div>{Array.from({ length: traySize }).map((_, i) => <span key={i} className="tray-slot">{tray[i]?.emoji ?? ''}</span>)}</div></section>
    <section className="panel"><h3>Tray Counts</h3><p>{Object.entries(groupedTray).map(([k,v]) => `${k}: ${v}`).join(' · ') || 'No items yet.'}</p></section>
    <section className="tool-row"><button onClick={restart}>🔁 Restart</button><button onClick={() => setMessage('Hint: match three identical cozy objects in the tray.')}>💡 Hint</button></section>
    {completed && <section className="panel complete-card"><h2>🧺 Pantry tidy.</h2><button className="primary-button" onClick={collect}>Collect Rewards</button></section>}
  </main>;
}
