import Image from 'next/image';
import Link from 'next/link';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';

const regions = [
  {
    number: '01',
    state: 'California',
    city: 'Ventura',
    title: 'Frances House',
    detail: 'A dedicated rental experience on the coast.',
    image: '/frances/frances-hero.jpg',
    href: '/frances',
  },
  {
    number: '02',
    state: 'Georgia',
    city: 'Augusta',
    title: 'Heard Avenue',
    detail: 'A restored duplex in Summerville Terrace.',
    image: '/heard/heard-01.jpg',
    href: '/heard',
  },
];

export default function Home() {
  return (
    <main>
      <SiteHeader />

      <section className="home-hero" data-reveal>
        <div className="hero-copy">
          <p className="eyebrow">Ventura, California · Augusta, Georgia</p>
          <h1>Homes with a<br /><em>sense of place.</em></h1>
          <p className="hero-deck">Two distinct homes. One straightforward place to explore them.</p>
        </div>
        <div className="tide-mark" aria-hidden="true">
          <span>Pacific</span>
          <b>↘</b>
          <span>Atlantic</span>
        </div>
      </section>

      <div className="current-line" aria-hidden="true">
        <div>VENTURA · AUGUSTA · THOUGHTFUL SPACES · COAST TO COAST · </div>
        <div>VENTURA · AUGUSTA · THOUGHTFUL SPACES · COAST TO COAST · </div>
      </div>

      <section className="places" id="places" aria-labelledby="places-title" data-reveal>
        <div className="section-intro">
          <p className="eyebrow">Choose a coast</p>
          <h2 id="places-title">Where are you headed?</h2>
        </div>
        <div className="region-grid">
          {regions.map((region) => (
            <Link className="region-card" href={region.href} key={region.city}>
              <Image src={region.image} alt={`${region.title} in ${region.city}`} fill sizes="(max-width: 800px) 100vw, 50vw" priority />
              <span className="region-wash" aria-hidden="true" />
              <span className="region-number">{region.number}</span>
              <span className="region-meta">{region.state}</span>
              <span className="region-content">
                <strong>{region.city}</strong>
                <span>{region.title}</span>
                <small>{region.detail}</small>
              </span>
              <span className="region-arrow" aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="founder-tease" data-reveal>
        <p className="eyebrow">Surfside REI</p>
        <p>Restoring useful, memorable homes in places worth staying.</p>
        <Link href="/about">Meet Jennifer <span aria-hidden="true">→</span></Link>
      </section>
      <SiteFooter />
    </main>
  );
}
