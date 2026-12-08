import Link from 'next/link';
import PageShell from '../components/PageShell';
import Breadcrumbs from '../components/Breadcrumbs';
import JsonLd from '../components/JsonLd';
import { SERVICES } from '@/data/services';
import { buildCollectionPageJsonLd } from '@/lib/seo/schema';
import { getWhatsAppUrl } from '@/lib/site-config';

export const metadata = {
  title: 'Buyer-Side Property Advisory Services in Mumbai',
  description:
    'Explore MM Properties services: Guided Home Buying, 80-Point Property Reports, Fair Price Analysis, Smart Negotiation, and Legal Verification Guidance.',
  alternates: { canonical: '/services' },
};

export default function ServicesHubPage() {
  const schema = buildCollectionPageJsonLd({
    name: 'MM Properties Advisory Services',
    description: metadata.description,
    path: '/services',
    items: SERVICES.map((s) => ({ name: s.title, path: `/services/${s.slug}` })),
  });

  return (
    <PageShell>
      <JsonLd data={schema} />
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }]} />
          <div className="section-header">
            <span className="section-badge">Buyer Representation</span>
            <h1 className="section-title">Property Advisory Services</h1>
            <p className="section-subtitle">
              Whether you are starting your search or validating a shortlisted flat before paying a booking token, choose the level of advisory support you need.
            </p>
          </div>

          <div className="content-grid-2">
            {SERVICES.map((service) => (
              <article key={service.slug} className="content-card">
                <h2>{service.title}</h2>
                <p>{service.shortDesc}</p>
                <ul className="checklist">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div style={{ marginTop: 'auto', paddingTop: '10px' }}>
                  <Link href={`/services/${service.slug}`} className="btn-outline">
                    Explore {service.title} &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="cta-panel">
            <div>
              <h2>Ready to discuss your Mumbai property plan?</h2>
              <p>Speak with our MahaRERA-registered advisory team (A51800020919) with zero obligation.</p>
            </div>
            <div className="cta-panel-actions">
              <Link href="/contact" className="btn-primary">
                Book Free Consultation
              </Link>
              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
