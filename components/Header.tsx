import Link from 'next/link';
import { LOGO_H, LOGO_SRC, LOGO_W, SITE_NAME } from '@/lib/brand';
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
  { key: 'authors', href: '/authors', label: 'Authors' },
];

export function Header() {
  return (
    <header className="hdr">
      <div className="wrap hdr-top">
        <Link className="logo" href="/" aria-label={`${SITE_NAME} home`}>
          <img src={LOGO_SRC} width={LOGO_W} height={LOGO_H} alt={SITE_NAME} />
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
