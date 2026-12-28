import Link from 'next/link';
import { TEAMS } from '@/lib/data';
import type { Fixture } from '@/lib/types';
import { Crest } from './ui';

/** One match line. Used on the home page, league page, article and sidebars. */
export function MatchRow({ m, short = false }: { m: Fixture; short?: boolean }) {
  const name = (id: string) => (short ? TEAMS[id].short : TEAMS[id].name);
  const status =
    m.status === 'live' ? (
      <span className="mstat live">
        <span className="dot" />
        {m.minute}
      </span>
    ) : m.status === 'ft' ? (
      <span className="mstat">FT</span>
    ) : (
      <span className="mstat">{m.time}</span>
    );
  return (
    <Link className={short ? 'mrow compact' : 'mrow'} href={`/match/${m.id}`}>
      {status}
      <span className="t h">
        <span className="n">{name(m.home)}</span>
        <Crest id={m.home} />
      </span>
      {m.status === 'up' ? (
        <span className="sc vs">vs</span>
      ) : (
        <span className="sc">
          {m.homeScore} - {m.awayScore}
        </span>
      )}
      <span className="t">
        <Crest id={m.away} />
        <span className="n">{name(m.away)}</span>
      </span>
      <span className="go">&rsaquo;</span>
    </Link>
  );
}

/** Small card used in the live score strip under the header. */
export function TickerCard({ m }: { m: Fixture }) {
  const live = m.status === 'live';
  const league = m.league.toUpperCase();
  const score = (v?: number) => (m.status === 'up' ? null : <b>{v}</b>);
  return (
    <Link className="tcard" href={`/match/${m.id}`}>
      <div className="tcard-h">
        <span>{league}</span>
        {live ? (
          <span className="live">
            <span className="dot" />
            {m.minute}
          </span>
        ) : (
          <span>{m.status === 'ft' ? 'Full time' : m.time}</span>
        )}
      </div>
      <div className="tr">
        <Crest id={m.home} size="xs" />
        <span>{TEAMS[m.home].name}</span>
        {score(m.homeScore)}
      </div>
      <div className="tr">
        <Crest id={m.away} size="xs" />
        <span>{TEAMS[m.away].name}</span>
        {score(m.awayScore)}
      </div>
    </Link>
  );
}
