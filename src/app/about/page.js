import Link from 'next/link';
import PageShell from '../components/PageShell';
import Breadcrumbs from '../components/Breadcrumbs';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

export const metadata = {
  title: 'About MM Properties — MahaRERA Real Estate Consultant in Dahisar, Mumbai',
  description:
    'Meet MM Properties (MahaRERA A51800020919), a buyer-side real estate agent & consultant in Dahisar East serving Borivali, Kandivali, Malad, Goregaon & Mira Road.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <PageShell>
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]} />
          <div className="section-header">
            <span className="section-badge">MahaRERA Registered &bull; {SITE_CONFIG.mahareraId}</span>
            <h1 className="section-title">About MM Properties</h1>
            <p className="section-subtitle">
              Buyer-side property consulting rooted in Mumbai’s Western Suburbs—built to replace high-pressure sales pitches with documented due diligence.
            </p>
          </div>

          <div className="quick-answer">
            <span className="quick-answer-label">Verified Advisory Identity</span>
            <p>
              MM Properties operates from {SITE_CONFIG.address.display} under MahaRERA Registration Number{' '}
              <strong>{SITE_CONFIG.mahareraId}</strong>. We represent homebuyers across {SITE_CONFIG.corridorSummary} through structured shortlisting, 80-point property audits, comparable pricing benchmarks, and legal verification coordination.
            </p>
          </div>

          <div className="content-grid-2">
            <article className="content-card">
              <h2>Our Buyer-First Advisory Model</h2>
              <p>
                Most homebuyers encounter two fragmented options: online listing portals that sell their phone number to dozens of agents, or builder sales teams incentivized to highlight only their own project.
              </p>
              <p>
                MM Properties bridges that gap with one dedicated consultant who compares projects side by side, checks RERA and municipal documentation, and evaluates true all-inclusive carpet-area cost before you pay a token.
              </p>
            </article>

            <article className="content-card">
              <h2>How to Verify Our MahaRERA Registration</h2>
              <ul className="checklist">
                <li>
                  Visit the official Maharashtra Real Estate Regulatory Authority portal:{' '}
                  <a href={SITE_CONFIG.mahareraPortalUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--secondary)', textDecoration: 'underline' }}>
                    maharera.maharashtra.gov.in
                  </a>
                </li>
                <li>Open Registered Real Estate Agents search.</li>
                <li>
                  Enter registration number <strong>{SITE_CONFIG.mahareraId}</strong> to confirm active registration details.
                </li>
                <li>Confirm office address in Dahisar (East), Mumbai 400068.</li>
                <li>
                  View our verified location &amp; updates on{' '}
                  <a
                    href={SITE_CONFIG.googleProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--secondary)', textDecoration: 'underline' }}
                  >
                    Google Business Profile
                  </a>
                  .
                </li>
              </ul>
            </article>
          </div>

          <div className="cta-panel">
            <div>
              <h2>Meet or speak with an advisor</h2>
              <p>
                Office hours: {SITE_CONFIG.officeHours.display} &bull; Call {SITE_CONFIG.phoneDisplay}
              </p>
            </div>
            <div className="cta-panel-actions">
              <Link href="/contact" className="btn-primary">
                Book Free Consultation
              </Link>
              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
