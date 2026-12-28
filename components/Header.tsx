import Link from 'next/link';
import { LEAGUES, NAV_LEAGUES, liveCount } from '@/lib/data';
import { Nav, type NavItem } from './Nav';
import { ThemeToggle } from './ThemeToggle';
import { Icon } from './ui';

const NAV_ITEMS: NavItem[] = [
  { key: 'home', href: '/', label: 'Home' },
  { key: 'scores', href: '/#matches', label: 'Scores' },
  { key: 'news', href: '/#news', label: 'News' },
  ...NAV_LEAGUES.map((id) => ({ key: id, href: `/league/${id}`, label: LEAGUES[id].name })),
  { key: 'transfers', href: '/#news', label: 'Transfers' },
];

export function Header() {
  return (
    <header className="hdr">
      <div className="wrap hdr-top">
        <Link className="logo" href="/">
          <span className="logo-mark">
            <Icon name="ball" />
          </span>
          <span>
            Pitch<em>side</em>
          </span>
        </Link>
        <div className="search" role="search">
          <Icon name="search" />
          <input type="search" placeholder="Search teams, players, leagues" aria-label="Search" />
        </div>
        <div className="hdr-actions">
          <span className="live-pill">
            <span className="dot" />
            {liveCount()} live now
          </span>
          <ThemeToggle />
          <a className="btn" href="#">
            Sign in
          </a>
        </div>
      </div>
      <Nav items={NAV_ITEMS} />
    </header>
  );
}
