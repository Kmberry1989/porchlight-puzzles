import type { Screen } from '../app/types';

interface BottomNavProps { screen: Screen; setScreen: (screen: Screen) => void; }
const nav: { screen: Screen; label: string; icon: string }[] = [
  { screen: 'home', label: 'Home', icon: '🏠' },
  { screen: 'games', label: 'Games', icon: '🧩' },
  { screen: 'prizes', label: 'Prizes', icon: '🎁' },
  { screen: 'settings', label: 'Settings', icon: '⚙️' },
];

export function BottomNav({ screen, setScreen }: BottomNavProps) {
  return <nav className="bottom-nav" aria-label="Main navigation">{nav.map(item => <button key={item.screen} className={screen === item.screen ? 'active' : ''} onClick={() => setScreen(item.screen)}><span>{item.icon}</span><strong>{item.label}</strong></button>)}</nav>;
}
