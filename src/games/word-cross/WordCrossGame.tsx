import { useState } from 'react';
import { wordCrossLevels } from './levels';
import type { PlayerProfile } from '../../systems/progression/types';
import { applyCompletionReward } from '../../systems/progression/profile';

interface Props { profile: PlayerProfile; setProfile: (p: PlayerProfile) => void; onBack: () => void; }

export function WordCrossGame({ profile, setProfile, onBack }: Props) {
  const [levelIndex, setLevelIndex] = useState(0);
  const level = wordCrossLevels[levelIndex];
  const [selected, setSelected] = useState<string[]>([]);
  const [found, setFound] = useState<string[]>([]);
  const [bonus, setBonus] = useState<string[]>([]);
  const [message, setMessage] = useState('Tap letters to make a word, then submit.');
  const [hintsUsed, setHintsUsed] = useState(0);
  const completed = level.requiredWords.every(w => found.includes(w));
  const currentWord = selected.join('');

  function submitWord() {
    if (currentWord.length < 2) { setMessage('Try a slightly longer word.'); return; }
    if (level.requiredWords.includes(currentWord) && !found.includes(currentWord)) {
      setFound([...found, currentWord]); setSelected([]); setMessage('Lovely word found.'); return;
    }
    if (level.bonusWords.includes(currentWord) && !bonus.includes(currentWord)) {
      setBonus([...bonus, currentWord]); setSelected([]); setMessage('Bonus word for the jar.'); return;
    }
    setMessage('Not on this postcard yet. Try another word.'); setSelected([]);
  }

  function revealHint() {
    const next = level.requiredWords.find(w => !found.includes(w));
    if (!next) return;
    setHintsUsed(h => h + 1);
    setMessage(`Gentle hint: one word starts with ${next[0]}.`);
  }

  function collect() {
    setProfile(applyCompletionReward(profile, { gameId: 'word-cross', levelId: level.id, difficulty: level.difficulty, hintsUsed, undosUsed: 0, bonusCount: bonus.length }));
    setMessage('Postcard complete. Rewards added.');
  }

  function resetFor(index: number) { setLevelIndex(index); setSelected([]); setFound([]); setBonus([]); setHintsUsed(0); setMessage('Tap letters to make a word, then submit.'); }

  return <main className="screen game-screen postcard-bg">
    <button className="text-button" onClick={onBack}>← Back to Games</button>
    <section className="panel game-header-card">
      <p className="eyebrow">{level.chapter}</p><h2>{level.title}</h2><p>{message}</p>
      <div className="level-strip">{wordCrossLevels.map((l, i) => <button key={l.id} className={i === levelIndex ? 'active tiny-level' : 'tiny-level'} onClick={() => resetFor(i)}>Level {l.id}</button>)}</div>
    </section>
    <section className="word-grid" aria-label="Crossword words">
      {level.requiredWords.map(word => <div key={word} className="word-row">{word.split('').map((letter, i) => <span key={`${word}-${i}`} className={found.includes(word) ? 'cross-cell filled' : 'cross-cell'}>{found.includes(word) ? letter : ''}</span>)}</div>)}
    </section>
    <section className="panel current-word"><p className="eyebrow">Current Word</p><h2>{currentWord || '—'}</h2></section>
    <section className="letter-wheel">{level.letters.map((letter, index) => <button key={`${letter}-${index}`} onClick={() => setSelected(s => [...s, letter])}>{letter}</button>)}</section>
    <section className="tool-row"><button onClick={() => setSelected([])}>Clear</button><button onClick={submitWord}>Submit</button><button onClick={revealHint}>💡 Hint</button></section>
    <section className="panel"><h3>Bonus Jar 🫙</h3><p>{bonus.length ? bonus.join(', ') : 'Extra words will collect here.'}</p></section>
    {completed && <section className="panel complete-card"><h2>💌 Postcard complete.</h2><button className="primary-button" onClick={collect}>Collect Rewards</button>{levelIndex < wordCrossLevels.length - 1 && <button className="secondary-button" onClick={() => resetFor(levelIndex + 1)}>Next Postcard</button>}</section>}
  </main>;
}
