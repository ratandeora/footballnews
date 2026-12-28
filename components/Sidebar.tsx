import Link from 'next/link';
import { NEWS, SCORERS, TABLE, TEAMS } from '@/lib/data';
import type { Fixture } from '@/lib/types';
import { MatchRow } from './MatchRow';
import { Crest } from './ui';

/** Mini Premier League table. `highlight` marks the teams the current page is about. */
export function SideTable({ limit = 6, highlight = [] }: { limit?: number; highlight?: string[] }) {
  return (
    <section className="card">
      <div className="card-h">
        <h3>Premier League</h3>
        <Link href="/league/pl#table">Full table &rsaquo;</Link>
      </div>
      <div className="tscroll">
        <table className="tbl sm">
          <thead>
            <tr>
              <th>#</th>
              <th className="l">Club</th>
              <th>P</th>
              <th>GD</th>
              <th>Pts</th>
            </tr>
          </thead>
          <tbody>
            {TABLE.slice(0, limit).map((r, i) => (
              <tr key={r.team} className={highlight.includes(r.team) ? 'me' : undefined}>
                <td className={`pos ${i < 4 ? 'z-ucl' : ''}`}>{i + 1}</td>
                <td className="l">
                  <Link className="club" href="/league/pl#table">
                    <Crest id={r.team} size="xs" />
                    {TEAMS[r.team].name}
                  </Link>
                </td>
                <td>{r.p}</td>
                <td>{r.gd > 0 ? '+' : ''}{r.gd}</td>
                <td className="pts">{r.pts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function SideScorers({ n = 5, seeAllHref = '/league/pl#scorers' }: { n?: number; seeAllHref?: string }) {
  return (
    <section className="card">
      <div className="card-h">
        <h3>Top scorers</h3>
        <Link href={seeAllHref}>See all &rsaquo;</Link>
      </div>
      <ul className="side-list card-b">
        {SCORERS.slice(0, n).map((s, i) => (
          <li key={s.slug}>
            <span className="r">{i + 1}</span>
            <Crest id={s.team} size="xs" />
            <div className="grow">
              <Link className="plink" href={`/player/${s.slug}`}>
                {s.name}
              </Link>
              <small>{TEAMS[s.team].name}</small>
            </div>
            <b className="big">{s.goals}</b>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function SideTrending({ n = 5 }: { n?: number }) {
  return (
    <section className="card">
      <div className="card-h">
        <h3>Trending now</h3>
      </div>
      <ol className="rank-list card-b">
        {NEWS.slice(0, n).map((x, i) => (
          <li key={x.slug}>
            <b>{i + 1}</b>
            <Link href={`/news/${x.slug}`}>
              <span className="t">{x.title}</span>
              <span className="meta">
                {x.tag} &middot; {x.time}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function SideLive({ matches }: { matches: Fixture[] }) {
  return (
    <section className="card">
      <div className="card-h">
        <h3>Live now</h3>
        <Link href="/#matches">All scores &rsaquo;</Link>
      </div>
      <div>
        {matches.map((m) => (
          <MatchRow key={m.id} m={m} short />
        ))}
      </div>
    </section>
  );
}
