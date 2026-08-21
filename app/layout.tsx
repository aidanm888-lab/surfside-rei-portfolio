import type { Metadata } from 'next';
import './globals.css';
import { MotionObserver } from './components/MotionObserver';

export const metadata: Metadata = {
  title: 'Surfside REI | Homes with a sense of place',
  description: 'Explore Surfside REI homes in Ventura, California and Augusta, Georgia.',
  metadataBase: new URL('https://surfside-rei.aidanm888.chatgpt.site'),
  icons: { icon: '/brand/surfside-crab-mark.jpg' },
  openGraph: {
    title: 'Surfside REI',
    description: 'Homes with a sense of place in Ventura, California and Augusta, Georgia.',
    type: 'website',
    images: [{ url: '/og.png', width: 1536, height: 1024, alt: 'Surfside REI — Homes with a sense of place.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Surfside REI',
    description: 'Homes with a sense of place in Ventura, California and Augusta, Georgia.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <MotionObserver />
        <div id="main-content">{children}</div>
      </body>
    </html>
  );
}
