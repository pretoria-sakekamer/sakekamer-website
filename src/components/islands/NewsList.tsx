import { useState } from 'react';
import { Tag } from '../ds/core/Tag';
import { Button } from '../ds/core/Button';
import { NewsCard } from '../site/NewsCard';
import type { PostCard } from '../../lib/news-shared';

type Filter = 'alles' | PostCard['kind'];
const filters: { id: Filter; label: string }[] = [
  { id: 'alles', label: 'Alles' },
  { id: 'artikel', label: 'Artikels' },
  { id: 'ledekollig', label: 'Ledekolligte' },
];

interface Props { posts: PostCard[]; base: string }

/** Cards per page: one large plus four rows of three. */
const PAGE = 13;

/** /nuus: filter by kind, then a grid of cards (the newest one large). */
export function NewsList({ posts, base }: Props) {
  const [filter, setFilter] = useState<Filter>('alles');
  const [shown, setShown] = useState(PAGE);
  const rows = filter === 'alles' ? posts : posts.filter(p => p.kind === filter);
  const visible = rows.slice(0, shown);
  return (
    <>
      <div className="tags nuus__tags" role="group" aria-label="Soort">
        {filters.map(f => (
          <Tag key={f.id} selected={filter === f.id} onClick={() => { setFilter(f.id); setShown(PAGE); }}>{f.label}</Tag>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{rows.length} stories</p>
      {rows.length
        ? <>
            <div className="nuus__grid">{visible.map((p, i) => <NewsCard key={p.slug} post={p} href={`${base}/${p.slug}`} big={i === 0} headingLevel="h2" />)}</div>
            {rows.length > shown && (
              <div className="nuus__more">
                <Button variant="secondary" onClick={() => setShown(n => n + 12)}>Wys meer stories</Button>
                <span>{shown} van {rows.length}</span>
              </div>
            )}
          </>
        : <p className="nuus__empty">{filter === 'ledekollig' ? 'Die eerste ledekolligte kom binnekort.' : 'Nog niks hier nie.'}</p>}
    </>
  );
}
