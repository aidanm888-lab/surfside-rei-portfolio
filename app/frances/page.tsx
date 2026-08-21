import type { Metadata } from 'next';
import Image from 'next/image';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';

export const metadata: Metadata = {
  title: 'Frances House | Surfside REI',
  description: 'Enter the dedicated Frances House rental experience in Ventura, California.',
  openGraph: { title: 'Frances House | Surfside REI', description: 'A Ventura rental with its own dedicated property experience.', images: ['/frances/frances-hero.jpg'] },
  twitter: { card: 'summary_large_image', title: 'Frances House | Surfside REI', description: 'A Ventura rental with its own dedicated property experience.', images: ['/frances/frances-hero.jpg'] },
};

export default function FrancesPage() {
  return (
    <main className="frances-page">
      <SiteHeader />
      <section className="frances-hero" data-reveal>
        <div className="frances-copy">
          <p className="eyebrow">Ventura · California</p>
          <h1>Frances<br /><em>House</em></h1>
          <p>400 Frances Street · Ventura, CA 93003</p>
          <a className="button-solid" href="https://frances-house-ventura.aidanm888.chatgpt.site/" target="_blank" rel="noreferrer">Enter the full Frances site ↗</a>
        </div>
        <figure><Image src="/frances/frances-hero.jpg" alt="Frances House in Ventura, California" fill sizes="(max-width: 760px) 100vw, 58vw" priority /></figure>
      </section>
      <section className="frances-note" data-reveal>
        <p className="eyebrow">A dedicated experience</p>
        <h2>The complete gallery, room-by-room tour, rental information, map and inquiry path live on Frances House’s own site.</h2>
        <p>This home base keeps the choice simple, then hands visitors directly to the property experience built for Frances.</p>
      </section>
      <section className="location-section frances-map" data-reveal>
        <div className="location-copy">
          <p className="eyebrow">Midtown Ventura</p>
          <h2>Between downtown and the coast.</h2>
          <a className="text-button" href="https://www.google.com/maps/dir/?api=1&destination=400+Frances+Street+Ventura+CA+93003" target="_blank" rel="noreferrer">Get directions <span>↗</span></a>
        </div>
        <iframe title="Map of 400 Frances Street in Ventura, California" src="https://www.google.com/maps?q=400+Frances+Street+Ventura+CA+93003&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
      <section className="property-cta">
        <p className="eyebrow">Ready to look closer?</p>
        <h2>Continue to the full Frances House tour.</h2>
        <div><a className="button-solid" href="https://frances-house-ventura.aidanm888.chatgpt.site/" target="_blank" rel="noreferrer">Open Frances House ↗</a><a className="button-line" href="mailto:surfmom805@gmail.com?subject=Frances%20House%20inquiry">Ask Jennifer</a></div>
      </section>
      <SiteFooter />
    </main>
  );
}
