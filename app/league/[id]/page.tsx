import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FollowButton } from '@/components/FollowButton';
import { MatchList, type MatchGroup } from '@/components/MatchList';
import { NewsCard } from '@/components/NewsCard';
import { SideScorers, SideTrending } from '@/components/Sidebar';
import { SortTable, type Row } from '@/components/SortTable';
import { Tabs } from '@/components/Tabs';
import { Crest, Emblem, FormChips } from '@/components/ui';
import { LEAGUES, LEAGUE_LIST, NEWS, SCORERS, TABLE, TEAMS, fixturesForLeague, tableZone, teamFixture } from '@/lib/data';
import type { CSSVars, LeagueId } from '@/lib/types';

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return LEAGUE_LIST.map((l) => ({ id: l.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const league = LEAGUES[id as LeagueId];
  return { title: league ? `${league.name} fixtures, table and top scorers` : 'League' };
}

function EmptyState({ children }: { children: React.ReactNode }) {
  return (
    <div className="card-b" style={{ padding: '28px 18px' }}>
      <p className="muted">{children}</p>
    </div>
  );
}

export default async function LeaguePage({ params }: Props) {
  const { id } = await params;
  const league = LEAGUES[id as LeagueId];
  if (!league) notFound();
  const isPL = league.id === 'pl';

  // matches grouped by day, in the order they appear in the data
  const groups: MatchGroup[] = [];
  fixturesForLeague(league.id).forEach((m) => {
    let g = groups.find((x) => x.title === m.day);
    if (!g) {
      g = { key: m.day, title: m.day, matches: [] };
      groups.push(g);
    }
    g.matches.push(m);
  });
  const round = league.matchday.split(' of ')[0];

  const tableRows = (
    <div className="tscroll">
      <table className="tbl">
        <thead>
          <tr>
            <th>#</th><th className="l">Club</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GF</th><th>GA</th><th>GD</th><th>Pts</th><th>Last 5</th>
          </tr>
        </thead>
        <tbody>
          {TABLE.map((r, i) => (
            <tr key={r.team} className={['mci', 'ars'].includes(r.team) ? 'me' : undefined}>
              <td className={`pos ${tableZone(i)}`}>{i + 1}</td>
              <td className="l">
                <Link className="club" href={`/match/${teamFixture(r.team)?.id}`}>
                  <Crest id={r.team} />
                  {TEAMS[r.team].name}
                </Link>
              </td>
              <td>{r.p}</td><td>{r.w}</td><td>{r.d}</td><td>{r.l}</td><td>{r.gf}</td><td>{r.ga}</td>
              <td>{r.gd > 0 ? '+' : ''}{r.gd}</td>
              <td className="pts">{r.pts}</td>
              <td><FormChips form={r.form} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const scorerRows: Row[] = SCORERS.map((s, i) => ({
    id: s.slug,
    keys: [i + 1, s.name, TEAMS[s.team].name, s.pos, s.apps, s.goals, s.assists, s.goals + s.assists],
    cells: [
      { c: i + 1, cls: 'pos' },
      { c: <Link className="plink" href={`/player/${s.slug}`}>{s.name}</Link>, cls: 'l' },
      { c: <span className="club"><Crest id={s.team} size="xs" />{TEAMS[s.team].name}</span>, cls: 'l' },
      { c: <span className="pos-tag">{s.pos}</span> },
      { c: s.apps },
      { c: s.goals, cls: 'pts' },
      { c: s.assists },
      { c: s.goals + s.assists },
    ],
  }));

  const news = NEWS.filter((n) => n.league === league.id || (isPL && !n.league)).slice(0, 4);

  const items = [
    {
      id: 'matches',
      label: 'Matches',
      content: (
        <>
          <div className="round-nav">
            <button type="button" aria-label="Previous matchday">&lsaquo;</button>
            <b>{round}</b>
            <button type="button" aria-label="Next matchday">&rsaquo;</button>
          </div>
          {groups.length ? (
            <MatchList groups={groups} variant="dates" />
          ) : (
            <EmptyState>No matches today. Fixtures appear here when the competition is back in action.</EmptyState>
          )}
        </>
      ),
    },
    {
      id: 'table',
      label: 'Table',
      content: isPL ? (
        <>
          {tableRows}
          <div className="legend">
            <span><i style={{ background: 'var(--blue)' }} />Champions League</span>
            <span><i style={{ background: '#f59e0b' }} />Europa League</span>
            <span><i style={{ background: 'var(--loss)' }} />Relegation</span>
          </div>
        </>
      ) : (
        <EmptyState>The demo table is only built for the Premier League. In the real site this tab is filled from the competition standings.</EmptyState>
      ),
    },
    {
      id: 'scorers',
      label: 'Top scorers',
      content: isPL ? (
        <>
          <div className="card-h">
            <h3>Golden Boot race</h3>
            <span className="muted">Click a column to sort</span>
          </div>
          <SortTable
            cols={[
              { label: '#' }, { label: 'Player', sort: 'text', cls: 'l' }, { label: 'Club', sort: 'text', cls: 'l' }, { label: 'Pos', sort: 'text' },
              { label: 'Apps', sort: 'num' }, { label: 'Goals', sort: 'num' }, { label: 'Assists', sort: 'num' }, { label: 'G+A', sort: 'num' },
            ]}
            rows={scorerRows}
            initial={{ col: 5, dir: 'desc' }}
          />
        </>
      ) : (
        <EmptyState>The demo scorers list is only built for the Premier League.</EmptyState>
      ),
    },
    {
      id: 'news',
      label: 'News',
      content: news.length ? (
        <div className="news-grid two">
          {news.map((n) => <NewsCard key={n.slug} item={n} />)}
        </div>
      ) : (
        <EmptyState>No {league.name} stories in the demo data yet.</EmptyState>
      ),
    },
  ];

  const facts = isPL
    ? [
        ['Holders', 'Liverpool (2024/25)'],
        ['Format', '20 clubs, 38 matchdays'],
        ['Leader', 'Arsenal, 42 pts'],
        ['Next round', 'Matchday 20 · 31 Dec'],
      ]
    : [['Country', league.country], ['Season', '2026/27'], ['Stage', league.matchday], ['Status', league.statusText]];

  return (
    <main className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>Competitions</span>
        <span>{league.name}</span>
      </nav>

      <section className="lhead" style={{ marginTop: 14, '--lc': league.color } as CSSVars}>
        <Emblem id={league.id} size="lg" />
        <div className="grow">
          <span className="tag ghost">{league.statusText}</span>
          <h1 style={{ marginTop: 8 }}>{league.name}</h1>
          <p>{league.country} &middot; Season 2026/27 &middot; {league.matchday}</p>
        </div>
        {league.stats && (
          <div className="lhead-stats">
            <div><b>{league.stats.clubs}</b><small>Clubs</small></div>
            <div><b>{league.stats.goals}</b><small>Goals</small></div>
            <div><b>{league.stats.perMatch}</b><small>Per match</small></div>
          </div>
        )}
        <FollowButton />
      </section>

      <div className="cols">
        <div className="stack">
          <section className="card">
            <Tabs items={items} syncHash />
          </section>
        </div>
        <aside className="stack">
          <section className="card">
            <div className="card-h"><h3>Season facts</h3></div>
            <ul className="info-list card-b">
              {facts.map(([label, value]) => (
                <li key={label}><span>{label}</span><b>{value}</b></li>
              ))}
            </ul>
          </section>
          {isPL && <SideScorers n={5} />}
          <SideTrending n={4} />
        </aside>
      </div>
    </main>
  );
}
