import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Bench, Pitch, StatBars, Timeline } from '@/components/MatchParts';
import { SideTable, SideTrending } from '@/components/Sidebar';
import { SortTable, type Row } from '@/components/SortTable';
import { Tabs } from '@/components/Tabs';
import { Crest, Emblem, FormChips, Rate, ordinal } from '@/components/ui';
import {
  FIXTURES, LEAGUES, TABLE, TEAMS, getFixture, getMatchDetail, playerSlugFromMatchName,
} from '@/lib/data';
import type { CSSVars, Fixture, PlayerStatRow } from '@/lib/types';

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return FIXTURES.map((f) => ({ id: f.id }));
}

const scoreText = (m: Fixture) => (m.status === 'up' ? 'v' : `${m.homeScore}-${m.awayScore}`);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const m = getFixture(id);
  if (!m) return { title: 'Match' };
  return { title: `${TEAMS[m.home].name} ${scoreText(m)} ${TEAMS[m.away].name}` };
}

function statRows(stats: PlayerStatRow[]): Row[] {
  return stats.map((p) => ({
    id: `${p[0]}-${p[1]}`,
    keys: [...p],
    cells: [
      { c: <span className="muted">{p[0]}</span>, cls: 'l' },
      { c: <Link className="plink" href={`/player/${playerSlugFromMatchName(p[1])}`}>{p[1]}</Link>, cls: 'l' },
      { c: <span className="pos-tag">{p[2]}</span> },
      { c: `${p[3]}'` },
      { c: <Rate value={p[4]} /> },
      { c: p[5] }, { c: p[6] }, { c: p[7] }, { c: p[8] },
      { c: `${p[9]}%` },
      { c: p[10] }, { c: p[11] }, { c: p[12] },
    ],
  }));
}

const STAT_COLS = [
  { label: '#', sort: 'num' as const, cls: 'l' }, { label: 'Player', sort: 'text' as const, cls: 'l' }, { label: 'Pos', sort: 'text' as const },
  { label: 'Min', sort: 'num' as const }, { label: 'Rating', sort: 'num' as const }, { label: 'G', sort: 'num' as const },
  { label: 'A', sort: 'num' as const }, { label: 'Sh', sort: 'num' as const }, { label: 'SoT', sort: 'num' as const },
  { label: 'Pass', sort: 'num' as const }, { label: 'KP', sort: 'num' as const }, { label: 'Tkl', sort: 'num' as const },
  { label: 'Duels', sort: 'num' as const },
];

export default async function MatchPage({ params }: Props) {
  const { id } = await params;
  const m = getFixture(id);
  if (!m) notFound();
  const detail = getMatchDetail(id);
  const league = LEAGUES[m.league];
  const home = TEAMS[m.home];
  const away = TEAMS[m.away];
  const isPL = m.league === 'pl';

  const teamLine = (team: string, formation?: string) => {
    if (!isPL) return null;
    const i = TABLE.findIndex((r) => r.team === team);
    if (i < 0) return null;
    return (
      <small>
        {formation && `${formation} · `}
        {ordinal(i + 1)} · <FormChips form={TABLE[i].form} />
      </small>
    );
  };
  const scorers = (side: 'home' | 'away') =>
    (detail?.events ?? [])
      .filter((e) => e.kind === 'goal' && e.side === side)
      .reverse()
      .map((e) => (
        <span key={e.min + e.who}>
          {e.who.split(' ').slice(-1)[0]} {e.min}
        </span>
      ));

  const progress = detail?.progress ?? Math.min(100, Math.round((parseInt(m.minute ?? '0', 10) / 90) * 100));
  const miniTable = TABLE.slice(0, 8);

  const tabs = detail && [
    {
      id: 'summary',
      label: 'Summary',
      content: (
        <>
          <div className="card-h">
            <h3>Match events</h3>
            <span className="muted">Newest first</span>
          </div>
          <div className="hl-grid" style={{ paddingTop: 0 }}>
            {detail.highlights.map((h, i) => (
              <div key={h.label} className="hl">
                <b style={i === 0 ? { color: 'var(--accent)' } : undefined}>{h.value}</b>
                <span>{h.label}</span>
                <small>{h.note}</small>
              </div>
            ))}
          </div>
          <Timeline events={detail.events} />
        </>
      ),
    },
    {
      id: 'lineups',
      label: 'Line-ups',
      content: (
        <>
          <Pitch
            home={m.home} away={m.away} homeFormation={detail.homeFormation} awayFormation={detail.awayFormation}
            homeXI={detail.homeXI} awayXI={detail.awayXI} homeStats={detail.homeStats} awayStats={detail.awayStats}
          />
          <div className="bench">
            <Bench title={`${home.name} bench`} rows={detail.homeBench} />
            <Bench title={`${away.name} bench`} rows={detail.awayBench} />
          </div>
        </>
      ),
    },
    {
      id: 'players',
      label: 'Player stats',
      content: (
        <>
          <Tabs
            variant="chips"
            aside={
              <span className="muted" style={{ marginLeft: 'auto', fontSize: 13 }}>
                Click a column to sort &middot; click a player for the full profile
              </span>
            }
            items={[
              { id: 'home', label: home.name, content: <SortTable small cols={STAT_COLS} rows={statRows(detail.homeStats)} initial={{ col: 4, dir: 'desc' }} /> },
              { id: 'away', label: away.name, content: <SortTable small cols={STAT_COLS} rows={statRows(detail.awayStats)} initial={{ col: 4, dir: 'desc' }} /> },
            ]}
          />
          <div className="potm">
            <span className="avatar" style={{ '--c1': home.c1, '--c2': home.c2 } as CSSVars}>{detail.playerOfMatch.initials}</span>
            <div>
              <small className="muted">Player of the match so far</small>
              <div>
                <Link className="plink" href={`/player/${detail.playerOfMatch.slug}`} style={{ font: '800 24px var(--display)', textTransform: 'uppercase' }}>
                  {detail.playerOfMatch.name}
                </Link>
              </div>
              <small className="muted">{detail.playerOfMatch.note}</small>
            </div>
          </div>
        </>
      ),
    },
    {
      id: 'team',
      label: 'Team stats',
      content: (
        <>
          <div className="card-h">
            <h3>Team statistics</h3>
            <span className="muted">
              <span style={{ color: 'var(--blue)' }}>&#9632;</span> {home.short} &nbsp; <span style={{ color: 'var(--live)' }}>&#9632;</span> {away.short}
            </span>
          </div>
          <StatBars stats={detail.teamStats} />
          <div style={{ height: 12 }} />
        </>
      ),
    },
    {
      id: 'h2h',
      label: 'Head to head',
      content: (
        <>
          <div className="card-h"><h3>Last 20 meetings</h3></div>
          <div className="h2h-bar">
            {detail.h2h.wins.map((w, i) => (
              <span key={i} style={{ flex: w }}>{w}</span>
            ))}
          </div>
          <div className="prob-l" style={{ padding: '0 18px 14px' }}>
            <span><b>{home.name}</b> wins</span><span>Draws</span><span><b>{away.name}</b> wins</span>
          </div>
          {detail.h2h.meetings.map((x) => (
            <div key={x.date} className="mini-m">
              <span className="muted">{x.date}</span>
              <span className="r">{x.home}</span>
              <b>{x.score}</b>
              <span>{x.away}</span>
            </div>
          ))}
        </>
      ),
    },
    {
      id: 'table',
      label: 'Table',
      content: (
        <>
          <div className="tscroll">
            <table className="tbl sm">
              <thead>
                <tr><th>#</th><th className="l">Club</th><th>P</th><th>W</th><th>D</th><th>L</th><th>GD</th><th>Pts</th></tr>
              </thead>
              <tbody>
                {miniTable.map((r, i) => (
                  <tr key={r.team} className={[m.home, m.away].includes(r.team) ? 'me' : undefined}>
                    <td className={`pos ${i < 4 ? 'z-ucl' : ''}`}>{i + 1}</td>
                    <td className="l"><span className="club"><Crest id={r.team} size="xs" />{TEAMS[r.team].name}</span></td>
                    <td>{r.p}</td><td>{r.w}</td><td>{r.d}</td><td>{r.l}</td>
                    <td>{r.gd > 0 ? '+' : ''}{r.gd}</td>
                    <td className="pts">{r.pts}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="legend">
            <Link href="/league/pl#table" style={{ color: 'var(--accent)', fontWeight: 600 }}>View full Premier League table &rsaquo;</Link>
          </div>
        </>
      ),
    },
  ];

  const info = detail?.info ?? [
    { label: 'Competition', value: league.name },
    { label: 'Day', value: m.day },
    { label: m.status === 'up' ? 'Kick-off' : 'Status', value: m.status === 'up' ? m.time ?? '' : m.status === 'ft' ? 'Full time' : `Live ${m.minute}` },
  ];

  return (
    <main className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <Link href={`/league/${league.id}`}>{league.name}</Link>
        <span>{league.matchday.split(' of ')[0]}</span>
        <span>{home.name} v {away.name}</span>
      </nav>

      <section className="card sb" style={{ marginTop: 14 }}>
        <div className="sb-top">
          <Link href={`/league/${league.id}`}>
            <Emblem id={league.id} size="sm" />
            {league.name} &middot; {league.matchday.split(' of ')[0]}
          </Link>
          <span>{detail ? `${detail.kickoff} · ${detail.venue.split(',')[0]}` : m.day}</span>
        </div>
        <div className="sb-grid">
          <div className="sb-team">
            <Crest id={m.home} size="lg" />
            <h2>{home.name}</h2>
            {teamLine(m.home, detail?.homeFormation)}
            <div className="sb-scorers">{scorers('home')}</div>
          </div>
          <div className="sb-center">
            {m.status === 'live' && (
              <span className="live-chip"><span className="dot" />LIVE {m.minute}</span>
            )}
            {m.status === 'ft' && (
              <span className="live-chip" style={{ background: 'var(--card-2)', color: 'var(--muted)' }}>Full time</span>
            )}
            {m.status === 'up' && (
              <span className="live-chip" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>Kick-off {m.time}</span>
            )}
            <div className="sb-score">
              {m.status === 'up' ? (
                <span className="sep">vs</span>
              ) : (
                <>
                  <span>{m.homeScore}</span>
                  <span className="sep">:</span>
                  <span>{m.awayScore}</span>
                </>
              )}
            </div>
            {m.status === 'live' && (
              <div className="sb-prog">
                <div className="bar" style={{ '--w': `${progress}%` } as CSSVars}><i /></div>
                <div><span>0&apos;</span><span>HT</span><span>90&apos;</span></div>
              </div>
            )}
          </div>
          <div className="sb-team">
            <Crest id={m.away} size="lg" />
            <h2>{away.name}</h2>
            {teamLine(m.away, detail?.awayFormation)}
            <div className="sb-scorers">{scorers('away')}</div>
          </div>
        </div>
      </section>

      <div className="cols">
        <div className="stack">
          <section className="card">
            {tabs ? (
              <Tabs items={tabs} syncHash />
            ) : (
              <div className="card-b" style={{ padding: '28px 18px' }}>
                <div className="card-h" style={{ padding: '0 0 10px' }}><h3>Match centre</h3></div>
                <p className="muted" style={{ marginBottom: 18, maxWidth: 560 }}>
                  Events, line-ups and player stats are only built into the demo for one match. In the real site every fixture has its own
                  match centre, filled from the data feed by its id.
                </p>
                <Link className="btn" href="/match/mci-ars">Open the full demo match</Link>
              </div>
            )}
          </section>
        </div>

        <aside className="stack">
          <section className="card">
            <div className="card-h"><h3>Match info</h3></div>
            <ul className="info-list card-b">
              {info.map((i) => (
                <li key={i.label}><span>{i.label}</span><b>{i.value}</b></li>
              ))}
            </ul>
          </section>
          {detail && (
            <section className="card">
              <div className="card-h"><h3>Win probability</h3></div>
              <div className="card-b">
                <div className="prob">
                  {detail.probability.map((p, i) => <i key={i} style={{ flex: p }} />)}
                </div>
                <div className="prob-l">
                  <span><b>{detail.probability[0]}%</b> {home.name.split(' ').slice(-1)[0]}</span>
                  <span><b>{detail.probability[1]}%</b> Draw</span>
                  <span><b>{detail.probability[2]}%</b> {away.name.split(' ').slice(-1)[0]}</span>
                </div>
              </div>
            </section>
          )}
          {isPL && <SideTable limit={8} highlight={[m.home, m.away]} />}
          <SideTrending n={3} />
        </aside>
      </div>
    </main>
  );
}
