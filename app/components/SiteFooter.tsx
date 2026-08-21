import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <p className="footer-mark">Surfside REI</p>
        <p className="footer-note">Ventura, California · Augusta, Georgia</p>
      </div>
      <div className="footer-links">
        <Link href="/heard">Heard Avenue</Link>
        <Link href="/frances">Frances House</Link>
        <Link href="/about">About Jennifer</Link>
      </div>
      <div className="footer-contact">
        <a href="mailto:surfmom805@gmail.com">surfmom805@gmail.com</a>
        <a href="tel:+18052050909">(805) 205-0909</a>
        <span className="social-row">
          <a href="https://www.instagram.com/seejeninvest/" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.linkedin.com/in/jennifer-miller-bba551295" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://www.facebook.com/profile.php?id=61560406232576" target="_blank" rel="noreferrer">Facebook</a>
        </span>
      </div>
      <p className="footer-legal">© {new Date().getFullYear()} Surfside REI. Property information should be independently verified.</p>
    </footer>
  );
}
