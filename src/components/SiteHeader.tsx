import Link from 'next/link';
import { SITE_NAME, SITE_OWNER } from '@/lib/site';

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="logo">
        {SITE_NAME}
      </Link>
      <Link href="/" className="home-tab">
        Главная
      </Link>
      <span className="owner">{SITE_OWNER}</span>
    </header>
  );
}
