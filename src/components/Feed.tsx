import Link from 'next/link';
import { POST_TYPES, type PostCardData, type PostStats } from '@/lib/types';
import { BoxIcon } from './Icons';
import { PostCard } from './PostCard';

const TICKER_TEXT = Array(3)
  .fill(
    POST_TYPES.filter((t) => t.value !== 'event')
      .map((t) => t.label.toUpperCase())
      .join(' /// '),
  )
  .join(' /// ');

export function TypeTicker() {
  return (
    <div className="ticker" aria-hidden="true">
      {TICKER_TEXT}
    </div>
  );
}

export function EmptyState({ label }: { label?: string }) {
  return (
    <section className="empty">
      <span className="ic" aria-hidden="true">
        <BoxIcon />
      </span>
      <h2>{label ? `По теме «${label}» пока пусто` : 'Пока пусто'}</h2>
      <p>Скоро здесь появятся материалы.</p>
      <Link href="/" className="btn dark" style={{ marginTop: 8 }}>
        Смотреть все материалы
      </Link>
    </section>
  );
}

// Ряды сетки в 4 колонки: 2+2, 1+1+2, 4. Неполный последний ряд растягиваем на всю ширину.
const BENTO_ROWS = [[2, 2], [1, 1, 2], [4]];

function bentoSpans(count: number): number[] {
  const spans: number[] = [];
  let left = count;
  for (let r = 0; left > 0; r++) {
    const row = BENTO_ROWS[r % BENTO_ROWS.length];
    if (left >= row.length) {
      spans.push(...row);
      left -= row.length;
    } else {
      spans.push(...(left === 1 ? [4] : [2, 2]));
      left = 0;
    }
  }
  return spans;
}

export function PostList({ posts, stats }: { posts: PostCardData[]; stats: Record<string, PostStats> }) {
  const spans = bentoSpans(posts.length);
  return (
    <div className="feed">
      {posts.map((p, i) => (
        <PostCard key={p.id} post={p} stats={stats[p.id]} index={i} span={spans[i]} />
      ))}
    </div>
  );
}
