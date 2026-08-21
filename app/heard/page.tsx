import type { Metadata } from 'next';
import Image from 'next/image';
import { HeardExperience } from '../components/HeardExperience';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';

export const metadata: Metadata = {
  title: 'Heard Avenue | Surfside REI',
  description: 'Tour the fully renovated duplex at 940 Heard Avenue in Augusta, Georgia.',
  openGraph: { title: 'Heard Avenue | Surfside REI', description: 'A restored two-residence property in Augusta, Georgia.', images: ['/heard/heard-01.jpg'] },
  twitter: { card: 'summary_large_image', title: 'Heard Avenue | Surfside REI', description: 'A restored two-residence property in Augusta, Georgia.', images: ['/heard/heard-01.jpg'] },
};

const facts = [
  ['5', 'Bedrooms'],
  ['2', 'Bathrooms'],
  ['2,355', 'Interior sq. ft.'],
  ['0.33', 'Acres'],
  ['1916', 'Built'],
  ['2', 'Residences'],
];

export default function HeardPage() {
  return (
    <main className="property-page heard-page">
      <SiteHeader />
      <section className="property-title" data-reveal>
        <p className="eyebrow">Augusta · Georgia</p>
        <h1>Heard<br /><em>Avenue</em></h1>
        <p>940 Heard Avenue · Augusta, GA 30904</p>
      </section>
      <figure className="property-hero-image">
        <Image src="/heard/heard-01.jpg" alt="Restored white duplex at 940 Heard Avenue" fill sizes="100vw" priority />
      </figure>
      <section className="fact-strip" aria-label="Property facts">
        {facts.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
      </section>

      <section className="property-intro" data-reveal>
        <p className="eyebrow">The property</p>
        <h2>One address.<br />Two independent homes.</h2>
        <div>
          <p>Heard is a fully renovated duplex in Augusta’s Summerville Terrace area. The property pairs a larger main residence with a separate one-bedroom suite, giving each side its own living rhythm.</p>
          <p>Inside, the work is direct: updated kitchens, light-filled rooms, durable finishes and flexible layouts. Outside, mature trees and deep porches make the third-acre lot feel settled.</p>
        </div>
      </section>

      <HeardExperience />

      <section className="video-tour" data-reveal aria-labelledby="video-title">
        <div className="video-copy">
          <p className="eyebrow">Original motion tour</p>
          <h2 id="video-title">See the house in motion.</h2>
          <p>This walkthrough comes from the original Surfside REI property site and remains part of Heard’s story.</p>
        </div>
        <video controls playsInline preload="metadata" poster="/heard/heard-01.jpg">
          <source src="/heard/heard-original-tour.mp4" type="video/mp4" />
          Your browser does not support the video tour.
        </video>
      </section>

      <section className="location-section" data-reveal>
        <div className="location-copy">
          <p className="eyebrow">Summerville Terrace</p>
          <h2>Augusta, close at hand.</h2>
          <p>Heard sits near Augusta University and the city’s historic central neighborhoods. The public listing reports a Walk Score of 66.</p>
          <a className="text-button" href="https://www.google.com/maps/dir/?api=1&destination=940+Heard+Avenue+Augusta+GA+30904" target="_blank" rel="noreferrer">Get directions <span>↗</span></a>
        </div>
        <iframe title="Map of 940 Heard Avenue in Augusta, Georgia" src="https://www.google.com/maps?q=940+Heard+Avenue+Augusta+GA+30904&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>

      <section className="property-details" data-reveal>
        <p className="eyebrow">At a glance</p>
        <div className="detail-grid">
          <div><span>Type</span><strong>Renovated multi-family duplex</strong></div>
          <div><span>Comfort</span><strong>Central air · Forced-air heat</strong></div>
          <div><span>Utilities</span><strong>Public water · Public sewer</strong></div>
          <div><span>Setting</span><strong>Summerville Terrace · Mature trees</strong></div>
        </div>
        <p className="source-note">Property facts reflect the current public Zillow/Hive MLS listing and the original Surfside REI site. Listing information should be independently verified.</p>
      </section>

      <section className="property-cta">
        <p className="eyebrow">Questions about Heard?</p>
        <h2>Talk directly with Surfside REI.</h2>
        <div><a className="button-solid" href="mailto:surfmom805@gmail.com?subject=Heard%20Avenue%20inquiry">Email Jennifer</a><a className="button-line" href="tel:+18052050909">Call (805) 205-0909</a></div>
      </section>
      <SiteFooter />
    </main>
  );
}
