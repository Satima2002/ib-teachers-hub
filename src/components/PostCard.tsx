import Link from 'next/link';
import { fmtDateTime } from '@/lib/format';
import { contentChips, typeLabel, type PostCardData, type PostStats } from '@/lib/types';
import { EyeIcon } from './Icons';

function typeText(post: PostCardData): string {
  if (post.type !== 'event' || !post.event_date) return typeLabel(post.type);
  const past = new Date(post.event_date).getTime() < Date.now();
  return `${typeLabel(post.type)} · ${past ? 'прошло' : 'скоро'} · ${fmtDateTime(post.event_date)}`;
}

export function TypeLine({ post }: { post: PostCardData }) {
  return (
    <div className="type-line" data-type={post.type}>
      {typeText(post)}
    </div>
  );
}

type CardProps = { post: PostCardData; stats?: PostStats; index: number; span: number };

export function PostCard({ post, stats, index, span }: CardProps) {
  const href = `/p/${post.slug}`;
  return (
    <article className="card" data-type={post.type} data-span={span}>
      <div className="strip">
        <span>{typeText(post)}</span>
        <span>{String(index + 1).padStart(2, '0')}</span>
      </div>
      <div className="card-body">
        <h2>
          <Link href={href}>{post.title}</Link>
        </h2>
        {post.excerpt && <p className="desc">{post.excerpt}</p>}
        <div className="chips">
          {contentChips(post.kinds).map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      </div>
      <div className="card-foot">
        <div className="byline">
          {post.author && <span>{post.author.name}</span>}
          <span className="views" title="Просмотры">
            <EyeIcon label="Просмотры" />
            {stats?.visitors ?? 0}
          </span>
          <span aria-hidden="true">Открыть →</span>
        </div>
      </div>
    </article>
  );
}
