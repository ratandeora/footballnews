'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from './ui';

export interface NavItem {
  key: string;
  href: string;
  label: string;
}

/** Which nav item is highlighted for the current URL. */
function activeKey(path: string) {
  if (path === '/') return 'home';
  if (path.startsWith('/news')) return 'news';
  if (path.startsWith('/league/')) return path.split('/')[2];
  // match and player pages belong to the demo Premier League fixture
  if (path.startsWith('/match') || path.startsWith('/player')) return 'pl';
  return '';
}

export function Nav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const active = activeKey(pathname);
  return (
    <nav className="wrap nav" aria-label="Main">
      {items.map((i) => (
        <Link key={i.key} href={i.href} className={i.key === active ? 'on' : undefined}>
          {i.label}
        </Link>
      ))}
      <Link className={`proto${pathname === '/flow' ? ' on' : ''}`} href="/flow">
        <Icon name="flow" />
        Project flow
      </Link>
    </nav>
  );
}
