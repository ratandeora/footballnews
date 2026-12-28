import Link from 'next/link';
import { newsByAuthor } from '@/lib/data';
import type { Author, CSSVars } from '@/lib/types';

/** Round initials badge in the author's own colours. */
export function AuthorAvatar({ a, size = 48 }: { a: Author; size?: number }) {
  const style: CSSVars = {
    '--c1': a.c1,
    '--c2': a.c2,
    width: size,
    height: size,
    fontSize: Math.round(size * 0.34),
    boxShadow: `inset 0 0 0 ${Math.max(2, Math.round(size * 0.05))}px var(--c2)`,
  };
  return (
    <span className="avatar" style={style} aria-hidden="true">
      {a.initials}
    </span>
  );
}

export const articleCount = (slug: string) => {
  const n = newsByAuthor(slug).length;
  return `${n} ${n === 1 ? 'article' : 'articles'}`;
};

/** One author on the listing page. The whole card links to the profile. */
export function AuthorCard({ a }: { a: Author }) {
  return (
    <Link className="card acard" href={`/author/${a.slug}`}>
      <AuthorAvatar a={a} size={76} />
      <div className="acard-body">
        <h3>{a.name}</h3>
        <span className="role">{a.role}</span>
        <p>{a.bio}</p>
        <div className="beat">
          {a.beat.map((b) => (
            <span className="chip" key={b}>
              {b}
            </span>
          ))}
        </div>
        <div className="meta">
          <span>{articleCount(a.slug)}</span>
          <span>&middot;</span>
          <span>{a.joined}</span>
        </div>
      </div>
    </Link>
  );
}
