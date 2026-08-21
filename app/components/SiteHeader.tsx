import Link from 'next/link';

export function SiteHeader({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return (
    <header className={`site-header ${tone === 'dark' ? 'header-dark' : ''}`}>
      <Link className="wordmark" href="/" aria-label="Surfside REI home">
        <span>Surfside</span>
        <small>Real Estate Investment</small>
      </Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        <Link href="/#places">Places</Link>
        <Link href="/heard">Heard</Link>
        <Link href="/frances">Frances</Link>
        <Link href="/about">Jennifer</Link>
        <Link className="nav-pill" href="mailto:surfmom805@gmail.com">Get in touch</Link>
      </nav>
      <details className="mobile-menu">
        <summary>Menu</summary>
        <nav aria-label="Mobile navigation">
          <Link href="/#places">Places</Link>
          <Link href="/heard">Heard</Link>
          <Link href="/frances">Frances</Link>
          <Link href="/about">Jennifer</Link>
          <Link href="mailto:surfmom805@gmail.com">Get in touch</Link>
        </nav>
      </details>
    </header>
  );
}
