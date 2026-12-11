import Link from 'next/link';
import PageShell from '../components/PageShell';
import Breadcrumbs from '../components/Breadcrumbs';
import ConsultationForm from '../components/ConsultationForm';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';

export const metadata = {
  title: 'Contact MM Properties — Book a Free Property Consultation',
  description:
    'Book a free Mumbai property consultation or visit our Dahisar East office. Call +91 99694 01763 or message on WhatsApp.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage({ searchParams }) {
  const prefillArea = typeof searchParams?.area === 'string' ? searchParams.area : '';

  return (
    <PageShell>
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]} />
          <div className="section-header">
            <span className="section-badge">Zero-Spam Consultation</span>
            <h1 className="section-title">Book Your Property Consultation</h1>
            <p className="section-subtitle">
              Tell us your target Mumbai suburb and budget, or reach our Dahisar (East) office directly by phone or WhatsApp.
            </p>
          </div>

          <div className="content-grid-2" style={{ alignItems: 'start' }}>
            <div>
              <ConsultationForm defaultLocation={prefillArea} leadSource="contact_page_form" />
            </div>

            <div style={{ display: 'grid', gap: '20px' }}>
              <div className="content-card">
                <h2>Direct Contact Details</h2>
                <p>
                  <strong>Phone:</strong>{' '}
                  <a href={SITE_CONFIG.phoneHref} style={{ color: 'var(--secondary)', fontWeight: 700 }}>
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </p>
                <p>
                  <strong>Email:</strong>{' '}
                  <a href={SITE_CONFIG.emailHref} style={{ color: 'var(--secondary)', fontWeight: 700 }}>
                    {SITE_CONFIG.email}
                  </a>
                </p>
                <p>
                  <strong>Office Address:</strong> {SITE_CONFIG.address.display}
                </p>
                <p>
                  <strong>Hours:</strong> {SITE_CONFIG.officeHours.display}
                </p>
                <p>
                  <strong>Registration:</strong> {SITE_CONFIG.mahareraLabel}
                </p>
                <p>
                  <strong>Google Profile:</strong>{' '}
                  <a
                    href={SITE_CONFIG.googleProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--secondary)', fontWeight: 700, textDecoration: 'underline' }}
                  >
                    View MM Properties on Google &rarr;
                  </a>
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '8px' }}>
                  <a
                    href={getWhatsAppUrl('Hi MM Properties! I would like to schedule a property consultation.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Chat on WhatsApp
                  </a>
                  <Link href="/areas" className="btn-outline">
                    Browse Area Guides
                  </Link>
                </div>
              </div>

              <div className="content-card">
                <h3>What Happens After You Submit?</h3>
                <ul className="checklist">
                  <li>One dedicated consultant reviews your budget, suburb, and BHK preferences.</li>
                  <li>We call or WhatsApp you within business hours—no mass broker distribution.</li>
                  <li>You receive 3–5 relevant options or an audit plan for properties you already shortlisted.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
