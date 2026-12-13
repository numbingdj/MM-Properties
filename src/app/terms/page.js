import PageShell from '../components/PageShell';
import Breadcrumbs from '../components/Breadcrumbs';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata = {
  title: 'Terms of Use',
  description: 'Terms governing use of the MM Properties website, buyer tools, and property consultation services.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <PageShell>
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Terms of Use', path: '/terms' }]} />
          <h1 className="section-title">Terms of Use</h1>
          <div style={{ maxWidth: '760px', lineHeight: 1.8, display: 'grid', gap: '18px' }}>
            <h2 style={{ fontSize: '22px', color: 'var(--primary)' }}>Advisory Scope &amp; Verification</h2>
            <p>
              Information, micro-market guides, and calculators on this website are provided for general home-buying guidance. Project availability, pricing, RERA timelines, stamp duty rates, approvals, and amenities must be independently verified from official developer/government documents prior to purchase.
            </p>
            <p>
              {SITE_CONFIG.brandName}, {SITE_CONFIG.mahareraLabel}, provides buyer-side property consulting and due diligence coordination. Formal legal, tax, and financial decisions should be reviewed with qualified professionals.
            </p>
            <h2 style={{ fontSize: '22px', color: 'var(--primary)' }}>Consultations &amp; Liability</h2>
            <p>
              Submitting a consultation request does not create a booking, allotment, or legal obligation. Final transactions are governed strictly by registered agreements and statutory disclosures from the relevant developer or seller.
            </p>
            <p>
              For questions, contact{' '}
              <a href={SITE_CONFIG.emailHref} style={{ color: 'var(--secondary)' }}>
                {SITE_CONFIG.email}
              </a>
              .
            </p>
            <p>
              <strong>Last updated:</strong> December 12, 2026
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
