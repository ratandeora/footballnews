import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FollowButton } from '@/components/FollowButton';
import { Radar } from '@/components/MatchParts';
import { SideScorers, SideTrending } from '@/components/Sidebar';
import { Crest, Rate, initials } from '@/components/ui';
import { LEAGUES, TEAMS, getPlayer, getPlayerDetail, PLAYERS, teamFixture, teamLeague } from '@/lib/data';
import type { CSSVars } from '@/lib/types';

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return Object.keys(PLAYERS).map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = getPlayer(id);
  return { title: p ? `${p.name} stats and profile` : 'Player' };
}

const POSITION_NAMES: Record<string, string> = {
  GK: 'Goalkeeper', RB: 'Right-back', LB: 'Left-back', CB: 'Centre-back', DM: 'Defensive midfield', CM: 'Central midfield',
  AM: 'Attacking midfield', RW: 'Right wing', LW: 'Left wing', ST: 'Striker',
};

export default async function PlayerPage({ params }: Props) {
  const { id } = await params;
  const basic = getPlayer(id);
  if (!basic) notFound();
  const detail = getPlayerDetail(id);
  const team = TEAMS[basic.team];
  const leagueId = teamLeague(basic.team) ?? 'pl';
  const league = LEAGUES[leagueId];
  const next = teamFixture(basic.team);
  const name = detail?.name ?? basic.name;
  const avatar: CSSVars = { '--c1': team.c1, '--c2': team.c2 };
  const form = detail ? [...detail.form].reverse() : [];
  const totals = detail?.competitions.reduce(
    (t, c) => ({ apps: t.apps + c.apps, min: t.min + c.min, goals: t.goals + c.goals, assists: t.assists + c.assists, shots: t.shots + c.shots, onTarget: t.onTarget + c.onTarget }),
    { apps: 0, min: 0, goals: 0, assists: 0, shots: 0, onTarget: 0 },
  );

  return (
    <main className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <Link href={`/league/${league.id}`}>{league.name}</Link>
        {next && <Link href={`/match/${next.id}`}>{TEAMS[next.home].name} v {TEAMS[next.away].name}</Link>}
        <span>{name}</span>
      </nav>

      <div className="cols">
        <div className="stack">
          <section className="card phead">
            <span className="avatar" style={avatar}>{initials(name)}</span>
            <div>
              <span className="tag">{detail?.positionTag ?? POSITION_NAMES[basic.pos] ?? basic.pos}</span>
              <h1 style={{ marginTop: 10 }}>{name}</h1>
              <div className="sub">
                <Link className="club" href={`/league/${league.id}`}>
                  <Crest id={basic.team} size="xs" />
                  {team.name}
                </Link>
                {detail && (
                  <>
                    <span>&middot;</span>
                    <span>{detail.nationality}</span>
                  </>
                )}
              </div>
              <div style={{ marginTop: 14, display: 'flex', gap: 10 }}>
                <FollowButton small />
                {next && <Link className="btn sm ghost" href={`/match/${next.id}`}>Back to match</Link>}
              </div>
            </div>
            {(detail?.shirt ?? basic.shirt) !== undefined && <span className="num">{detail?.shirt ?? basic.shirt}</span>}
          </section>

          <section className="card">
            <div className="card-h"><h3>Player info</h3></div>
            <div className="facts">
              {detail ? (
                <>
                  <div className="fact"><small>Age</small><b>{detail.age} years</b></div>
                  <div className="fact"><small>Height</small><b>{detail.height}</b></div>
                  <div className="fact"><small>Preferred foot</small><b>{detail.foot}</b></div>
                  <div className="fact"><small>Shirt</small><b>#{detail.shirt}</b></div>
                  <div className="fact"><small>Position</small><b>{detail.position}</b></div>
                  <div className="fact"><small>Nationality</small><b>{detail.nationality}</b></div>
                </>
              ) : (
                <>
                  <div className="fact"><small>Club</small><b>{team.name}</b></div>
                  <div className="fact"><small>Position</small><b>{POSITION_NAMES[basic.pos] ?? basic.pos}</b></div>
                  {basic.shirt !== undefined && <div className="fact"><small>Shirt</small><b>#{basic.shirt}</b></div>}
                </>
              )}
            </div>
          </section>

          {detail ? (
            <>
              <section className="card">
                <div className="card-h">
                  <h3>Season 2026/27</h3>
                  <span className="muted">Premier League</span>
                </div>
                <div className="kpis">
                  {detail.season.map((k) => (
                    <div key={k.label} className={`kpi${k.hot ? ' hot' : ''}`}>
                      <b>{k.value}</b>
                      <small>{k.label}</small>
                    </div>
                  ))}
                </div>
              </section>

              <section className="card fbar-wrap">
                <div className="card-h">
                  <h3>Recent form</h3>
                  <span className="muted">Match rating, last 5</span>
                </div>
                <div className="fbars">
                  {form.map((f) => (
                    <div key={f.date} className="fbar">
                      <b>{f.rating.toFixed(1)}</b>
                      <div className="col" style={{ '--v': `${Math.round(((f.rating - 5) / 5) * 100)}%` } as CSSVars} />
                      <span>
                        {f.opponent.slice(0, 3).toUpperCase()}
                        <br />
                        {f.date}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="card">
                <div className="card-h"><h3>Last 5 matches</h3></div>
                <div className="tscroll">
                  <table className="tbl sm">
                    <thead>
                      <tr><th className="l">Date</th><th className="l">Opponent</th><th>Result</th><th>Min</th><th>G</th><th>A</th><th>Rating</th></tr>
                    </thead>
                    <tbody>
                      {detail.form.map((f) => (
                        <tr key={f.date}>
                          <td className="l">{f.date}</td>
                          <td className="l"><span className="club">{f.venue === 'H' ? 'vs' : '@'} {f.opponent}</span></td>
                          <td>{f.result}</td>
                          <td>90&apos;</td>
                          <td>{f.goals}</td>
                          <td>{f.assists}</td>
                          <td><Rate value={f.rating} /></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="card">
                <div className="card-h"><h3>By competition</h3></div>
                <div className="tscroll">
                  <table className="tbl sm">
                    <thead>
                      <tr><th className="l">Competition</th><th>Apps</th><th>Min</th><th>G</th><th>A</th><th>Shots</th><th>SoT</th></tr>
                    </thead>
                    <tbody>
                      {detail.competitions.map((c) => (
                        <tr key={c.name}>
                          <td className="l">{c.name}</td><td>{c.apps}</td><td>{c.min.toLocaleString('en-GB')}</td>
                          <td>{c.goals}</td><td>{c.assists}</td><td>{c.shots}</td><td>{c.onTarget}</td>
                        </tr>
                      ))}
                      {totals && (
                        <tr style={{ background: 'var(--card-2)', fontWeight: 800 }}>
                          <td className="l">Total</td><td>{totals.apps}</td><td>{totals.min.toLocaleString('en-GB')}</td>
                          <td>{totals.goals}</td><td>{totals.assists}</td><td>{totals.shots}</td><td>{totals.onTarget}</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          ) : (
            <>
              {basic.goals !== undefined && (
                <section className="card">
                  <div className="card-h">
                    <h3>Season 2026/27</h3>
                    <span className="muted">{league.name}</span>
                  </div>
                  <div className="kpis">
                    <div className="kpi hot"><b>{basic.goals}</b><small>Goals</small></div>
                    <div className="kpi"><b>{basic.assists}</b><small>Assists</small></div>
                    <div className="kpi"><b>{basic.apps}</b><small>Appearances</small></div>
                  </div>
                </section>
              )}
              <section className="card">
                <div className="card-b" style={{ padding: '24px 18px' }}>
                  <p className="muted" style={{ marginBottom: 16, maxWidth: 560 }}>
                    Form, attributes and the competition breakdown are only built into the demo for one player. In the real site every
                    player page is filled from the data feed by the player id.
                  </p>
                  <Link className="btn" href="/player/erling-haaland">Open the full demo profile</Link>
                </div>
              </section>
            </>
          )}
        </div>

        <aside className="stack">
          {detail && (
            <section className="card">
              <div className="card-h"><h3>Attributes</h3></div>
              <div className="radar"><Radar attrs={detail.attributes} /></div>
            </section>
          )}
          {next && (
            <section className="card">
              <div className="card-h"><h3>{next.status === 'live' ? 'Live match' : next.status === 'up' ? 'Next match' : 'Latest match'}</h3></div>
              <div className="card-b">
                <Link href={`/match/${next.id}`} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Crest id={basic.team} size="md" />
                  <div style={{ flex: 1 }}>
                    <b>{TEAMS[next.home].name} v {TEAMS[next.away].name}</b>
                    <div className="muted" style={{ fontSize: 13 }}>
                      {next.status === 'live' ? `Live now · ${next.minute}` : next.status === 'up' ? `Today · ${next.time}` : 'Full time'}
                    </div>
                  </div>
                  {next.status !== 'up' && (
                    <b style={{ font: '800 28px var(--display)' }}>{next.homeScore} - {next.awayScore}</b>
                  )}
                </Link>
              </div>
            </section>
          )}
          <SideScorers n={5} />
          <SideTrending n={3} />
        </aside>
      </div>
    </main>
  );
}

