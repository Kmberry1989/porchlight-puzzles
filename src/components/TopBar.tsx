import type { PlayerProfile } from '../systems/progression/types';

interface TopBarProps { profile: PlayerProfile; title?: string; onSettings: () => void; }

export function TopBar({ profile, title = 'Porchlight Puzzles', onSettings }: TopBarProps) {
  return (
    <header className="top-bar">
      <div>
        <p className="eyebrow">Level {profile.playerLevel}</p>
        <h1>{title}</h1>
      </div>
      <div className="currency-row" aria-label="Player rewards">
        <span title="Stars">⭐ {profile.stars}</span>
        <span title="Buttons">🧵 {profile.buttons}</span>
        <button className="icon-button" onClick={onSettings} aria-label="Open settings">⚙️</button>
      </div>
    </header>
  );
}
