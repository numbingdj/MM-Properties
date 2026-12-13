import PageShell from '../components/PageShell';
import Breadcrumbs from '../components/Breadcrumbs';
import { SITE_CONFIG } from '@/lib/site-config';

export const metadata = {
  title: 'Privacy Policy',
  description: 'How MM Properties collects, uses and protects consultation enquiry information.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <PageShell>
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Privacy Policy', path: '/privacy' }]} />
          <h1 className="section-title">Privacy Policy</h1>
          <div style={{ maxWidth: '760px', lineHeight: 1.8, display: 'grid', gap: '18px' }}>
            <h2 style={{ fontSize: '22px', color: 'var(--primary)' }}>Information We Collect</h2>
            <p>
              {SITE_CONFIG.brandName} collects the information you submit through our consultation forms, including name, phone number, optional email address, preferred location, budget range, property type, and purchase timeline.
            </p>
            <h2 style={{ fontSize: '22px', color: 'var(--primary)' }}>How We Use &amp; Protect Enquiry Data</h2>
            <p>
              Information is used solely to respond to property enquiries, coordinate calls or WhatsApp conversations with a dedicated advisor, and share relevant shortlists. We do not sell or share personal enquiry data with unrelated brokers.
            </p>
            <p>
              Form submissions are transmitted over HTTPS and delivered to authorised {SITE_CONFIG.brandName} advisors. Optional analytics run only when you consent to analytics cookies.
            </p>
            <h2 style={{ fontSize: '22px', color: 'var(--primary)' }}>Contact for Data Requests</h2>
            <p>
              You may request correction or deletion of your enquiry details by emailing{' '}
              <a href={SITE_CONFIG.emailHref} style={{ color: 'var(--secondary)' }}>
                {SITE_CONFIG.email}
              </a>{' '}
              or calling{' '}
              <a href={SITE_CONFIG.phoneHref} style={{ color: 'var(--secondary)' }}>
                {SITE_CONFIG.phoneDisplay}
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
