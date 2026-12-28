import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MatchRow } from '@/components/MatchRow';
import { NewsCard } from '@/components/NewsCard';
import { SideLive, SideTable, SideTrending } from '@/components/Sidebar';
import { Thumb } from '@/components/ui';
import { FIXTURES, GENERIC_BODY, NEWS, getNews } from '@/lib/data';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return NEWS.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const n = getNews(slug);
  return { title: n ? n.title : 'News' };
}

/** Article body lines: "## Heading", "> quote | source", otherwise a paragraph. */
function Body({ lines }: { lines: string[] }) {
  return (
    <div className="prose" style={{ marginTop: 28 }}>
      {lines.map((l, i) => {
        if (l.startsWith('## ')) return <h2 key={i}>{l.slice(3)}</h2>;
        if (l.startsWith('> ')) {
          const [quote, source] = l.slice(2).split(' | ');
          return (
            <blockquote key={i}>
              {quote}
              {source && <small>{source}</small>}
            </blockquote>
          );
        }
        return <p key={i}>{l}</p>;
      })}
    </div>
  );
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const news = getNews(slug);
  if (!news) notFound();

  const embed = FIXTURES.find((f) => f.league === news.league && f.status === 'live') ?? FIXTURES.find((f) => f.status === 'live');
  const sideMatches = [...FIXTURES.filter((f) => f.day.includes('today'))].sort((a, b) => Number(b.status === 'live') - Number(a.status === 'live')).slice(0, 3);
  const more = NEWS.filter((n) => n.slug !== news.slug).slice(0, 4);

  return (
    <main className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <Link href="/#news">News</Link>
        <span>{news.tag}</span>
      </nav>
      <div className="cols">
        <article className="article">
          <span className="tag">{news.tag}</span>
          <h1>{news.title}</h1>
          <p className="lead">
            {news.lead ?? 'A closer look at the story, the numbers behind it and what it means for the table.'}
          </p>
          <div className="byline">
            <span className="avatar">SD</span>
            <div>
              <b>Sports Desk</b>Published {news.time} &middot; {news.readTime}
            </div>
            <div className="share">
              <button type="button" className="btn sm ghost">Share</button>
              <button type="button" className="btn sm ghost hide-sm">Save</button>
            </div>
          </div>
          <Thumb news={news} className="wide" />
          <Body lines={news.body ?? GENERIC_BODY} />

          {embed && (
            <div className="card embed">
              <div className="card-h">
                <h3>Live match</h3>
                <Link href={`/match/${embed.id}`}>Open match centre &rsaquo;</Link>
              </div>
              <MatchRow m={embed} />
            </div>
          )}

          <div className="taglist">
            <span className="chip">{news.tag}</span>
            <span className="chip">Football</span>
            <span className="chip">Analysis</span>
          </div>

          <div className="sec-h"><h2>More stories</h2></div>
          <div className="news-grid two" style={{ padding: 0 }}>
            {more.map((n) => <NewsCard key={n.slug} item={n} />)}
          </div>
        </article>

        <aside className="stack">
          <SideLive matches={sideMatches} />
          <SideTable limit={6} highlight={['mci', 'ars']} />
          <SideTrending n={5} />
        </aside>
      </div>
    </main>
  );
}
