import { EmptyState, PostList, TypeTicker } from '@/components/Feed';
import { SiteHeader } from '@/components/SiteHeader';
import { getFeed, getStats } from '@/lib/posts';
import { SITE_NAME } from '@/lib/site';

export const revalidate = 60; // лента обновляется раз в минуту

export default async function Home() {
  const [posts, stats] = await Promise.all([getFeed(), getStats()]);

  return (
    <>
      <SiteHeader />
      <TypeTicker />
      <main className="wrap">
        <h1 className="hero">{SITE_NAME}</h1>
        {posts.length === 0 ? <EmptyState /> : <PostList posts={posts} stats={stats} />}
      </main>
    </>
  );
}
