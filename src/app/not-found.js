import Link from 'next/link';
import PageShell from './components/PageShell';

export const metadata = {
  title: 'Page Not Found',
  description: 'The page you requested could not be found on MM Properties.',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <PageShell>
      <section className="section">
        <div className="container" style={{ maxWidth: '720px' }}>
          <span className="section-badge">404 &bull; Page Not Found</span>
          <h1 className="section-title">We couldn&apos;t find that page.</h1>
          <p className="section-subtitle" style={{ marginBottom: '32px' }}>
            Explore Mumbai micro-market guides, our advisory services, interactive calculators, or book a consultation directly.
          </p>
          <div className="tag-pills">
            <Link href="/flats" className="tag-pill">Browse Verified Flats</Link>
            <Link href="/areas" className="tag-pill">Western Suburbs Areas</Link>
            <Link href="/services" className="tag-pill">Advisory Services</Link>
            <Link href="/tools" className="tag-pill">Buyer Calculators</Link>
            <Link href="/guides" className="tag-pill">Home-Buying Guides</Link>
            <Link href="/contact" className="tag-pill">Book Consultation</Link>
          </div>
          <div style={{ marginTop: '24px' }}>
            <Link href="/flats" className="btn-primary">Explore Curated Flats &rarr;</Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
