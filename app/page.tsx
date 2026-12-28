import Link from 'next/link';
import { DateStrip, type Day } from '@/components/DateStrip';
import { MatchList, type MatchGroup } from '@/components/MatchList';
import { TickerCard } from '@/components/MatchRow';
import { NewsGrid } from '@/components/NewsGrid';
import { SideScorers, SideTable, SideTrending } from '@/components/Sidebar';
import { Crest, Emblem, Thumb } from '@/components/ui';
import { LEAGUE_LIST, NEWS, getAuthor, todayFixtures } from '@/lib/data';
import type { CSSVars, NewsItem } from '@/lib/types';

const DAYS: Day[] = [
  { label: 'Sat', num: 26 }, { label: 'Sun', num: 27 }, { label: 'Mon', num: 28, today: true },
  { label: 'Tue', num: 29 }, { label: 'Wed', num: 30 }, { label: 'Thu', num: 31 }, { label: 'Fri', num: 1 },
];
const GROUP_ORDER = ['pl', 'll', 'sa', 'l1', 'spl'] as const;
const NEWS_TAGS = ['Premier League', 'Transfers', 'La Liga', 'Champions League', 'Analysis'];

function SmallStory({ item }: { item: NewsItem }) {
  return (
    <Link className="card story-sm" href={`/news/${item.slug}`}>
      <Thumb news={item} />
      <div>
        <span className="kicker">{item.tag}</span>
        <h3>{item.title}</h3>
        <div className="meta">
          <span>{item.time}</span>
        </div>
      </div>
    </Link>
  );
}

export default function HomePage() {
  const today = todayFixtures();
  const ticker = [...today].sort((a, b) => Number(b.status === 'live') - Number(a.status === 'live'));
  const groups: MatchGroup[] = GROUP_ORDER.map((id) => ({
    key: id,
    league: id,
    matches: today.filter((m) => m.league === id),
  })).filter((g) => g.matches.length > 0);
  const hero = NEWS[0];

  return (
    <>
      <div className="ticker">
        <div className="wrap ticker-in" aria-label="Live scores">
          {ticker.map((m) => (
            <TickerCard key={m.id} m={m} />
          ))}
        </div>
      </div>

      <main className="wrap">
        <section className="hero" id="top">
          <Link className="story-lg thumb" href={`/news/${hero.slug}`} style={{ '--g': hero.gradient } as CSSVars}>
            {hero.pair && (
              <div className="pair">
                <Crest id={hero.pair[0]} />
                <Crest id={hero.pair[1]} />
              </div>
            )}
            <div className="shade" />
            <div className="txt">
              <span className="tag">{hero.tag}</span>
              <h1>{hero.title}</h1>
              <p>Three points separate Arsenal and Manchester City before kick-off. Form, injuries, line-ups and the numbers that could decide it.</p>
              <div className="meta">
                <span>By {getAuthor(hero.author)?.name ?? 'Staff reporter'}</span>
                <span>&middot;</span>
                <span>{hero.time}</span>
                <span>&middot;</span>
                <span>{hero.readTime}</span>
              </div>
            </div>
          </Link>
          <div className="hero-side">
            {[NEWS[1], NEWS[2], NEWS[3]].map((n) => (
              <SmallStory key={n.slug} item={n} />
            ))}
          </div>
        </section>

        <div className="sec-h" id="competitions">
          <h2>
            Ongoing competitions
            <small>Pick a league to see its matches, table and top scorers</small>
          </h2>
          <Link href="/league/pl">All competitions &rsaquo;</Link>
        </div>
        <div className="comp-grid">
          {LEAGUE_LIST.map((l) => (
            <Link key={l.id} className="card comp" href={`/league/${l.id}`} style={{ '--c': l.accent } as CSSVars}>
              <div className="comp-top">
                <Emblem id={l.id} />
                <div>
                  <h3>{l.name}</h3>
                  <small>{l.country}</small>
                </div>
                <span className={`status ${l.status}`}>{l.statusText}</span>
              </div>
              <div className="bar" style={{ '--w': `${l.progress}%` } as CSSVars}>
                <i />
              </div>
              <div className="comp-row">
                <span>{l.matchday}</span>
                <b>Season 2026/27</b>
              </div>
            </Link>
          ))}
        </div>

        <div className="sec-h" id="matches">
          <h2>
            Matches
            <small>Live scores, results and fixtures</small>
          </h2>
        </div>
        <div className="cols" style={{ marginTop: 0 }}>
          <div className="stack">
            <DateStrip days={DAYS} />
            <MatchList groups={groups} variant="leagues" note="Kick-off times in your local time" />
          </div>
          <aside className="stack">
            <SideTable limit={6} highlight={['mci', 'ars']} />
            <SideScorers n={5} />
            <SideTrending n={5} />
          </aside>
        </div>

        <div className="sec-h" id="news">
          <h2>
            Latest news
            <small>Only football, updated through the day</small>
          </h2>
          <a href="#news">More stories &rsaquo;</a>
        </div>
        <NewsGrid items={NEWS} tags={NEWS_TAGS} />
      </main>
    </>
  );
}
