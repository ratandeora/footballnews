import Link from 'next/link';
import type { NewsItem } from '@/lib/types';
import { Thumb } from './ui';

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <Link className="card ncard" href={`/news/${item.slug}`}>
      <Thumb news={item} />
      <div className="body">
        <span className="kicker">{item.tag}</span>
        <h3>{item.title}</h3>
        <div className="meta">
          <span>{item.time}</span>
          <span>&middot;</span>
          <span>{item.readTime}</span>
        </div>
      </div>
    </Link>
  );
}
