import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';

export const metadata: Metadata = {
  title: 'Jennifer Miller | Founder of Surfside REI',
  description: 'Meet Jennifer Miller, founder of Surfside REI.',
};

export default function AboutPage() {
  return (
    <main className="about-page">
      <SiteHeader />
      <section className="about-hero" data-reveal>
        <div className="about-title">
          <p className="eyebrow">Founder · Surfside REI</p>
          <h1>Jennifer<br /><em>Miller</em></h1>
        </div>
        <figure><Image src="/brand/jennifer-miller.jpg" alt="Jennifer Miller aboard a boat" fill sizes="(max-width: 760px) 90vw, 42vw" priority /></figure>
      </section>
      <section className="about-story" data-reveal>
        <p className="eyebrow">From law to real estate</p>
        <div className="about-lead">A former attorney and business owner who brought more than two decades of operating experience into real estate investment.</div>
        <div className="about-body">
          <p>Jennifer spent over 20 years building a respected career and business in California. After retiring from that chapter, she returned to an interest that had long taken a back seat: real estate.</p>
          <p>She studied the field through classes and mentorship, then selected Augusta, Georgia as Surfside REI’s first investment market. The appeal was practical: steady professional travel, a strong medical and university presence, and homes with room to become more useful.</p>
          <p>Surfside REI is based in Ventura, California. Its work centers on comfortable, distinctive living spaces and careful renovation—not growth for its own sake.</p>
        </div>
      </section>
      <section className="founder-principles" data-reveal>
        <p className="eyebrow">The operating idea</p>
        <div><span>01</span><h2>Choose places with real daily demand.</h2></div>
        <div><span>02</span><h2>Make the home useful before making it impressive.</h2></div>
        <div><span>03</span><h2>Keep the character. Fix what gets in the way.</h2></div>
      </section>
      <section className="about-links">
        <div><p className="eyebrow">Follow Jennifer</p><a href="https://www.instagram.com/seejeninvest/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.linkedin.com/in/jennifer-miller-bba551295" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://www.facebook.com/profile.php?id=61560406232576" target="_blank" rel="noreferrer">Facebook ↗</a></div>
        <div><p className="eyebrow">Explore the homes</p><Link href="/heard">Heard Avenue →</Link><Link href="/frances">Frances House →</Link></div>
      </section>
      <SiteFooter />
    </main>
  );
}
