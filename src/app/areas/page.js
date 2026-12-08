import Link from 'next/link';
import PageShell from '../components/PageShell';
import Breadcrumbs from '../components/Breadcrumbs';
import JsonLd from '../components/JsonLd';
import { AREAS } from '@/data/areas';
import { buildCollectionPageJsonLd } from '@/lib/seo/schema';
import { getWhatsAppUrl } from '@/lib/site-config';

export const metadata = {
  title: 'Mumbai Western Suburbs Property Guides',
  description:
    'Compare flats and residential micro-markets across Dahisar, Borivali, Kandivali, Malad, Goregaon, Mira Road, Bhayander and Andheri West.',
  alternates: { canonical: '/areas' },
};

export default function AreasHubPage() {
  const collectionSchema = buildCollectionPageJsonLd({
    name: 'Mumbai Western Suburbs Micro-Market Guides',
    description: metadata.description,
    path: '/areas',
    items: AREAS.map((a) => ({ name: `Flats in ${a.name}`, path: `/areas/${a.slug}` })),
  });

  return (
    <PageShell>
      <JsonLd data={collectionSchema} />
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Areas', path: '/areas' }]} />
          <div className="section-header">
            <span className="section-badge">Western Suburbs Corridor</span>
            <h1 className="section-title">Mumbai Micro-Market Guides</h1>
            <p className="section-subtitle">
              Evaluate East vs. West connectivity, Metro access, housing formats, and RERA due-diligence checkpoints across 8 Western Suburbs.
            </p>
          </div>

          <div className="quick-answer">
            <span className="quick-answer-label">Corridor Overview</span>
            <p>
              MM Properties specializes in buyer-side property consulting across Mumbai’s Western Suburbs—anchored by our core Dahisar–Malad corridor (Dahisar, Borivali, Kandivali, Malad) and extending to Goregaon, Mira Road, Bhayander, and Andheri West.
            </p>
          </div>

          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Suburb</th>
                  <th>Corridor Tier</th>
                  <th>Primary Transit &amp; Positioning</th>
                  <th>Guide</th>
                </tr>
              </thead>
              <tbody>
                {AREAS.map((area) => (
                  <tr key={area.slug}>
                    <td>
                      <strong>{area.name}</strong>
                    </td>
                    <td>{area.corridor}</td>
                    <td>{area.tagline}</td>
                    <td>
                      <Link href={`/areas/${area.slug}`} style={{ color: 'var(--secondary)', fontWeight: 700 }}>
                        Explore {area.name} &rarr;
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="content-grid-3">
            {AREAS.map((area) => (
              <article key={area.slug} className="content-card">
                <span className="section-badge" style={{ padding: 0, marginBottom: 0 }}>
                  {area.corridor}
                </span>
                <h2>Flats in {area.name}</h2>
                <p>{area.metaDescription}</p>
                <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
                  <Link href={`/areas/${area.slug}`} className="btn-outline" style={{ width: '100%' }}>
                    Read {area.name} Buyer Guide &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="cta-panel">
            <div>
              <h2>Not sure which suburb fits your budget and commute?</h2>
              <p>Compare 2–3 micro-markets side by side with a dedicated MahaRERA-registered advisor.</p>
            </div>
            <div className="cta-panel-actions">
              <Link href="/contact" className="btn-primary">
                Book Free Consultation
              </Link>
              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="btn-secondary">
                WhatsApp Advisor
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
