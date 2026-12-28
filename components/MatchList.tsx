'use client';

import { useState } from 'react';
import Link from 'next/link';
import { LEAGUES } from '@/lib/data';
import type { Fixture, LeagueId, MatchStatus } from '@/lib/types';
import { MatchRow } from './MatchRow';
import { Emblem } from './ui';

export interface MatchGroup {
  key: string;
  /** league groups show the competition header, date groups show a date heading */
  league?: LeagueId;
  title?: string;
  matches: Fixture[];
}

type Filter = 'all' | MatchStatus;
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'live', label: 'Live' },
  { id: 'ft', label: 'Finished' },
  { id: 'up', label: 'Upcoming' },
];

interface Props {
  groups: MatchGroup[];
  /** "leagues": one card per competition (home). "dates": one block per day (league page). */
  variant: 'leagues' | 'dates';
  note?: string;
}

/** Match list with All / Live / Finished / Upcoming filter chips. */
export function MatchList({ groups, variant, note }: Props) {
  const [filter, setFilter] = useState<Filter>('all');

  const chips = (
    <div className="chips">
      {FILTERS.map((f) => (
        <button key={f.id} type="button" className={`chip${filter === f.id ? ' on' : ''}`} onClick={() => setFilter(f.id)}>
          {f.label}
        </button>
      ))}
    </div>
  );

  const visible = groups
    .map((g) => ({ ...g, matches: g.matches.filter((m) => filter === 'all' || m.status === filter) }))
    .filter((g) => g.matches.length > 0);

  const empty = <p className="muted" style={{ padding: '24px 18px' }}>No matches in this view.</p>;

  if (variant === 'dates') {
    return (
      <>
        <div className="subtabs">{chips}</div>
        <div>
          {visible.length === 0
            ? empty
            : visible.map((g) => (
                <section key={g.key} className="lg-group">
                  <div className="date-h">{g.title}</div>
                  {g.matches.map((m) => (
                    <MatchRow key={m.id} m={m} />
                  ))}
                </section>
              ))}
        </div>
      </>
    );
  }

  return (
    <>
      <div className="toolbar">
        {chips}
        {note && (
          <span className="muted" style={{ fontSize: 13 }}>
            {note}
          </span>
        )}
      </div>
      <div className="stack">
        {visible.length === 0 && <div className="card">{empty}</div>}
        {visible.map((g) => {
          const league = g.league ? LEAGUES[g.league] : null;
          return (
            <section key={g.key} className="card lg-group">
              {league && (
                <div className="lg-h">
                  <Emblem id={league.id} size="sm" />
                  <div>
                    <b>{league.name}</b> <small>{league.country}</small>
                  </div>
                  <Link className="go" href={`/league/${league.id}`}>
                    Table &amp; fixtures &rsaquo;
                  </Link>
                </div>
              )}
              {g.matches.map((m) => (
                <MatchRow key={m.id} m={m} />
              ))}
            </section>
          );
        })}
      </div>
    </>
  );
}
