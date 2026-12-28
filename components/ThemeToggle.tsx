'use client';

import type { ReactNode } from 'react';
import { Icon } from './ui';

/**
 * Switches between dark and light. The saved choice is applied before first paint by the small
 * script in app/layout.tsx, so there is no flash. Pass children to render it as a text button.
 */
export function ThemeToggle({ className = 'icon-btn', children }: { className?: string; children?: ReactNode }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* private mode: the theme still changes for this visit */
    }
  };
  return (
    <button type="button" className={className} onClick={toggle} aria-label="Switch light or dark theme">
      {children ?? (
        <>
          <Icon name="sun" className="i-sun" />
          <Icon name="moon" className="i-moon" />
        </>
      )}
    </button>
  );
}
