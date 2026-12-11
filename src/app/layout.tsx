import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import { SITE_NAME } from '@/lib/site';
import './globals.css';

// IBM Plex Sans — текст и заголовки, IBM Plex Mono — ярлыки. Оба с кириллицей.
const body = IBM_Plex_Sans({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500', '700'],
  variable: '--font-body',
  display: 'swap',
});
const mono = IBM_Plex_Mono({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: SITE_NAME, template: `%s · ${SITE_NAME}` },
  description: 'Материалы, тренажёры и кружки.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#000000',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${body.variable} ${mono.variable}`}>
      <body>
        {children}
        <footer className="site-footer">
          <span>© {SITE_NAME}</span>
          <span>Результаты тренажёров видит только автор</span>
        </footer>
      </body>
    </html>
  );
}
