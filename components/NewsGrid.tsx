'use client';

import { useState } from 'react';
import type { NewsItem } from '@/lib/types';
import { NewsCard } from './NewsCard';

/** News cards with category chips that filter by tag. */
export function NewsGrid({ items, tags }: { items: NewsItem[]; tags: string[] }) {
  const [tag, setTag] = useState('All');
  const shown = tag === 'All' ? items : items.filter((n) => n.tag === tag);
  return (
    <>
      <div className="chips" style={{ marginBottom: 16 }}>
        {['All', ...tags].map((t) => (
          <button key={t} type="button" className={`chip${tag === t ? ' on' : ''}`} onClick={() => setTag(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="news-grid">
        {shown.map((n) => (
          <NewsCard key={n.slug} item={n} />
        ))}
      </div>
    </>
  );
}
