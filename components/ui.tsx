import type { ReactNode } from 'react';
import { LEAGUES, TEAMS } from '@/lib/data';
import type { CSSVars, LeagueId, NewsItem } from '@/lib/types';

export type IconName = 'ball' | 'trophy' | 'swap' | 'chart' | 'search' | 'sun' | 'moon' | 'flow';

const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  switch (name) {
    case 'ball':
      return (
        <svg {...base} strokeWidth={1.6} className={className}>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M12 7.5l3.8 2.8-1.4 4.4H9.6l-1.4-4.4z" />
          <path d="M12 7.5V2.6M15.8 10.3l4.6-1.5M14.4 14.7l2.9 3.9M9.6 14.7l-2.9 3.9M8.2 10.3L3.6 8.8" />
        </svg>
      );
    case 'trophy':
      return (
        <svg {...base} strokeWidth={1.6} className={className}>
          <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
          <path d="M8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 21h8M10 17h4" />
        </svg>
      );
    case 'swap':
      return (
        <svg {...base} strokeWidth={1.6} className={className}>
          <path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5" />
        </svg>
      );
    case 'chart':
      return (
        <svg {...base} strokeWidth={1.6} className={className}>
          <path d="M5 20V11M11 20V4M17 20v-6M2 20h20" />
        </svg>
      );
    case 'search':
      return (
        <svg {...base} strokeWidth={2} className={className}>
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
      );
    case 'sun':
      return (
        <svg {...base} strokeWidth={2} className={className}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      );
    case 'moon':
      return (
        <svg {...base} strokeWidth={2} className={className}>
          <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" />
        </svg>
      );
    case 'flow':
      return (
        <svg {...base} strokeWidth={2} className={className}>
          <rect x="3" y="3" width="6" height="6" rx="1" />
          <rect x="15" y="15" width="6" height="6" rx="1" />
          <path d="M9 6h4a2 2 0 0 1 2 2v7" />
        </svg>
      );
  }
}

/** Team crest generated from the team colours (no real logos). */
export function Crest({ id, size = '' }: { id: string; size?: '' | 'xs' | 'md' | 'lg' }) {
  const team = TEAMS[id];
  const style: CSSVars = { '--c1': team.c1, '--c2': team.c2 };
  if (team.dark) {
    style.color = '#111';
    style.textShadow = 'none';
  }
  return (
    <span className={`crest ${size}`.trim()} style={style}>
      {team.short}
    </span>
  );
}

/** Competition emblem square. */
export function Emblem({ id, size = '' }: { id: LeagueId; size?: '' | 'sm' | 'lg' }) {
  const league = LEAGUES[id];
  return (
    <span className={`emb ${size}`.trim()} style={{ '--c': league.color } as CSSVars}>
      {league.short}
    </span>
  );
}

export function FormChips({ form }: { form: string }) {
  return (
    <span className="fm">
      {[...form].map((c, i) => (
        <i key={i} className={c.toLowerCase()}>
          {c}
        </i>
      ))}
    </span>
  );
}

export const rateClass = (r: number) => (r >= 8 ? 'hi' : r >= 7.2 ? 'mid' : r >= 6.6 ? 'ok' : 'low');
export function Rate({ value }: { value: number }) {
  return <span className={`rate ${rateClass(value)}`}>{value.toFixed(1)}</span>;
}

/** Gradient thumbnail with either two crests or a glyph. Pass children for overlays. */
export function Thumb({ news, className = '', children }: { news: NewsItem; className?: string; children?: ReactNode }) {
  return (
    <div className={`thumb ${className}`.trim()} style={{ '--g': news.gradient } as CSSVars}>
      {news.pair ? (
        <div className="pair">
          <Crest id={news.pair[0]} />
          <Crest id={news.pair[1]} />
        </div>
      ) : (
        <span className="glyph">
          <Icon name={news.icon} />
        </span>
      )}
      {children}
    </div>
  );
}

export const ordinal = (n: number) => {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

export const initials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();
