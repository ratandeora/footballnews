'use client';

import { useEffect, useState, type ReactNode } from 'react';

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

interface Props {
  items: TabItem[];
  /** "tabs" = underlined tab bar, "chips" = pill buttons (sub navigation) */
  variant?: 'tabs' | 'chips';
  /** keep the active tab in the URL hash (#table) and react to links that point at it */
  syncHash?: boolean;
  /** extra content on the right of the chips bar */
  aside?: ReactNode;
}

export function Tabs({ items, variant = 'tabs', syncHash = false, aside }: Props) {
  const [active, setActive] = useState(items[0].id);
  const idsKey = items.map((i) => i.id).join('|');

  useEffect(() => {
    if (!syncHash) return;
    const ids = idsKey.split('|');
    const readHash = () => {
      const h = window.location.hash.slice(1);
      if (ids.includes(h)) setActive(h);
    };
    // links on the same page (for example "See all" next to the table) just change the hash
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a) return;
      const u = new URL(a.href, window.location.href);
      const id = u.hash.slice(1);
      if (u.pathname === window.location.pathname && ids.includes(id)) setActive(id);
    };
    readHash();
    window.addEventListener('hashchange', readHash);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('hashchange', readHash);
      document.removeEventListener('click', onClick);
    };
  }, [idsKey, syncHash]);

  const select = (id: string) => {
    setActive(id);
    if (syncHash) window.history.replaceState(null, '', `#${id}`);
  };

  const buttons = items.map((i) => (
    <button
      key={i.id}
      type="button"
      role="tab"
      aria-selected={active === i.id}
      className={`${variant === 'tabs' ? 'tab' : 'chip'}${active === i.id ? ' on' : ''}`}
      onClick={() => select(i.id)}
    >
      {i.label}
    </button>
  ));

  return (
    <>
      {variant === 'tabs' ? (
        <div className="tabs" role="tablist">
          {buttons}
        </div>
      ) : (
        <div className="subtabs">
          <div className="chips" role="tablist">
            {buttons}
          </div>
          {aside}
        </div>
      )}
      {items.map((i) => (
        <div key={i.id} role="tabpanel" className={`panel${active === i.id ? ' on' : ''}`}>
          {i.content}
        </div>
      ))}
    </>
  );
}
