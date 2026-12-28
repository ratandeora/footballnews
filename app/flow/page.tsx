import type { Metadata } from 'next';
import { Fragment } from 'react';
import Link from 'next/link';
import { ShotFrame } from '@/components/ShotFrame';
import { ThemeToggle } from '@/components/ThemeToggle';

export const metadata: Metadata = { title: 'Project flow' };

interface Step {
  href: string;
  title: string;
  route: string;
  /** label on the arrow leading to the next step */
  go: string;
  list: string[];
  action: string;
}

const STEPS: Step[] = [
  {
    href: '/', title: 'Home', route: '/', go: 'tap a\nleague',
    list: ['Live score ticker', 'Top stories and hero', 'Ongoing competitions with progress', "Today's matches with filters", 'Mini table, top scorers, trending'],
    action: 'Taps a competition card or any match row',
  },
  {
    href: '/league/pl', title: 'League', route: '/league/[id]', go: 'tap a\nmatch',
    list: ['League header and season info', 'Matches by matchday', 'Full table with form and zones', 'Top scorers (sortable)', 'League news'],
    action: 'Taps a fixture in the matches tab',
  },
  {
    href: '/match/mci-ars', title: 'Match', route: '/match/[id]', go: 'tap a\nplayer',
    list: ['Scoreboard and live minute', 'Events timeline', 'Line-ups on a pitch', 'Player stats per team (sortable)', 'Team stats, head to head, table'],
    action: 'Taps a player name in the stats or line-up',
  },
  {
    href: '/player/erling-haaland', title: 'Player', route: '/player/[id]', go: '',
    list: ['Profile and key facts', 'Season numbers and form chart', 'Last 5 matches', 'Attributes radar', 'Link back to the match'],
    action: 'Goes back to the match or explores another player',
  },
];

const DATA_ROWS = [
  ['Home', 'Ticker, hero, competitions, matches, news', 'Live fixtures, competition status, latest articles, top standings', '/'],
  ['League', 'Matches, table, scorers, news', 'Competition and season, fixtures by round, standings, top scorers', '/league/[id]'],
  ['Match', 'Timeline, line-ups, player and team stats, H2H', 'Fixture, events, line-ups with formation, per-player and per-team match stats', '/match/[id]'],
  ['Player', 'Profile, season stats, form, recent matches', 'Player profile, season and competition stats, last matches with ratings', '/player/[id]'],
  ['Article', 'Story, embedded match, related news', 'Article text, author, tags, related fixture', '/news/[slug]'],
];

const NEXT_STEPS = [
  ['Review this design', 'Tell me what to change: colours, layout, sections to add or remove, more leagues.'],
  ['Choose where live data comes from', 'A football data API for fixtures, tables and stats, plus an admin panel or a news feed for articles. Everything the pages read is in lib/data.ts, so that is the one file to swap.'],
  ['Make the data live', 'Replace the functions in lib/data.ts with fetch calls (with caching and revalidation) and the pages update without layout changes.'],
  ['Add real images and polish', 'Team crests, player photos and article images, then speed and mobile testing, then deploy.'],
];

export default function FlowPage() {
  return (
    <main className="wrap">
      <section className="flow-hero">
        <span className="tag">Next.js prototype</span>
        <h1 style={{ marginTop: 14 }}>
          From the homepage to <em>player stats</em> in three taps
        </h1>
        <p>
          This page maps how a fan moves through the site. Every preview below is the real page; click one to open it. Teams, scores and
          stats are demo data so the design can be reviewed before any live data exists.
        </p>
      </section>

      <div className="sec-h"><h2>The fan journey</h2></div>
      <div className="card story">
        {['Opens 1010soccer', 'Sees live scores and top football news', 'Picks a league', 'Picks a match', 'Reads lineups and player stats', 'Opens a player profile'].map((s, i, a) => (
          <Fragment key={s}>
            <span>{s}</span>
            {i < a.length - 1 && <i>&rarr;</i>}
          </Fragment>
        ))}
      </div>

      <div className="sec-h">
        <h2>
          Page flow
          <small>Click any preview to open that page</small>
        </h2>
      </div>
      <div className="flow">
        {STEPS.map((s) => (
          <div key={s.title} className="card step" data-go={s.go}>
            <ShotFrame href={s.href} title={s.title} />
            <h3>{s.title}</h3>
            <div><code>{s.route}</code></div>
            <ul>
              {s.list.map((x) => <li key={x}>{x}</li>)}
            </ul>
            <div className="act"><b>User action:</b> {s.action}</div>
          </div>
        ))}
      </div>

      <div className="sec-h"><h2>Other paths</h2></div>
      <div className="grid-3">
        <Link className="card path" href="/news/title-race-knife-edge">
          <span className="kicker">Home &rarr; Article</span>
          <h4>Read a news story</h4>
          <p>Any news card opens the article page with an embedded live match card that links into the match centre.</p>
          <span className="btn sm ghost" style={{ justifySelf: 'start' }}>Open article page</span>
        </Link>
        <Link className="card path" href="/league/pl#table">
          <span className="kicker">Any page &rarr; Table</span>
          <h4>Jump straight to a table</h4>
          <p>Nav links and mini tables deep link into the league tabs, for example /league/pl#table or #scorers.</p>
          <span className="btn sm ghost" style={{ justifySelf: 'start' }}>Open the table</span>
        </Link>
        <div className="card path">
          <span className="kicker">Every page</span>
          <h4>Always available</h4>
          <p>Search, light and dark theme, the live count and the main league navigation stay in the header on every page.</p>
          <ThemeToggle className="btn sm ghost">Try the theme switch</ThemeToggle>
        </div>
      </div>

      <div className="sec-h">
        <h2>
          What each page needs
          <small>The data each route reads (all of it lives in lib/data.ts for now)</small>
        </h2>
      </div>
      <div className="card tscroll">
        <table className="tbl">
          <thead>
            <tr><th className="l">Page</th><th className="l">Main sections</th><th className="l">Data it will need</th><th className="l">Route</th></tr>
          </thead>
          <tbody>
            {DATA_ROWS.map(([page, sections, data, route]) => (
              <tr key={page}>
                <td className="l"><b>{page}</b></td>
                <td className="l">{sections}</td>
                <td className="l">{data}</td>
                <td className="l"><code className="code">{route}</code></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="sec-h"><h2>Next steps</h2></div>
      <div className="card">
        <ol className="steps-next card-b" style={{ paddingTop: 8 }}>
          {NEXT_STEPS.map(([title, text], i) => (
            <li key={title}>
              <b className="n">{i + 1}</b>
              <div>
                <b>{title}</b>
                <div className="muted">{text}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}
