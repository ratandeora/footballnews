import type { Metadata } from 'next';
import Link from 'next/link';
import { AuthorCard } from '@/components/AuthorBits';
import { SITE_NAME } from '@/lib/brand';
import { AUTHORS, NEWS } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Authors',
  description: `The reporters, analysts and editors behind every story on ${SITE_NAME}.`,
};

export default function AuthorsPage() {
  return (
    <main className="wrap">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span>Authors</span>
      </nav>

      <header className="page-h">
        <h1>Our authors</h1>
        <p>The reporters, analysts and editors behind every story on {SITE_NAME}.</p>
        <div className="meta">
          <span>{AUTHORS.length} authors</span>
          <span>&middot;</span>
          <span>{NEWS.length} stories</span>
        </div>
      </header>

      <div className="authors-grid">
        {AUTHORS.map((a) => (
          <AuthorCard key={a.slug} a={a} />
        ))}
      </div>
    </main>
  );
}
