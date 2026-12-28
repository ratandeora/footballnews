import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { AuthorAvatar, articleCount } from '@/components/AuthorBits';
import { NewsCard } from '@/components/NewsCard';
import { SideTrending } from '@/components/Sidebar';
import { AUTHORS, getAuthor, newsByAuthor } from '@/lib/data';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return AUTHORS.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getAuthor(slug);
  return a ? { title: a.name, description: `${a.name}, ${a.role}. ${a.bio}` } : { title: 'Author' };
}

export default async function AuthorPage({ params }: Props) {
  const { slug } = await params;
  const author = getAuthor(slug);
  if (!author) notFound();

  const stories = newsByAuthor(author.slug);
  const others = AUTHORS.filter((a) => a.slug !== author.slug);
  const first = author.name.split(' ')[0];

  return (
    <main className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <Link href="/authors">Authors</Link>
        <span>{author.name}</span>
      </nav>

      <div className="cols">
        <div className="stack">
          <section className="card ahead">
            <AuthorAvatar a={author} size={120} />
            <div className="ahead-body">
              <span className="tag">{author.role}</span>
              <h1>{author.name}</h1>
              <p>{author.bio}</p>
              <div className="beat">
                {author.beat.map((b) => (
                  <span className="chip" key={b}>
                    {b}
                  </span>
                ))}
              </div>
            </div>
            <dl className="ahead-facts">
              <div>
                <dt>Stories</dt>
                <dd>{stories.length}</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>{author.location}</dd>
              </div>
              <div>
                <dt>With us</dt>
                <dd>{author.joined.replace('Joined ', 'Since ')}</dd>
              </div>
            </dl>
          </section>

          <div className="sec-h" style={{ margin: '14px 0 0' }}>
            <h2>
              Stories by {first}
              <small>{articleCount(author.slug)}</small>
            </h2>
            <Link href="/authors">All authors &rsaquo;</Link>
          </div>
          <div className="news-grid fit">
            {stories.map((n) => (
              <NewsCard key={n.slug} item={n} />
            ))}
          </div>
        </div>

        <aside className="stack">
          <section className="card">
            <div className="card-h">
              <h3>More authors</h3>
              <Link href="/authors">See all &rsaquo;</Link>
            </div>
            <ul className="alist">
              {others.map((a) => (
                <li key={a.slug}>
                  <Link href={`/author/${a.slug}`}>
                    <AuthorAvatar a={a} size={42} />
                    <span>
                      <b>{a.name}</b>
                      <small>{a.role}</small>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
          <SideTrending n={5} />
        </aside>
      </div>
    </main>
  );
}
