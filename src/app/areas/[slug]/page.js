import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell from '@/app/components/PageShell';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import JsonLd from '@/app/components/JsonLd';
import { AREAS, AREAS_BY_SLUG } from '@/data/areas';
import { getFlats } from '@/lib/store';
import { buildServiceJsonLd, buildFaqJsonLd } from '@/lib/seo/schema';

export const revalidate = 60;
import { buildOpenGraph, getWhatsAppUrl } from '@/lib/site-config';

export function generateStaticParams() {
  return AREAS.map((area) => ({ slug: area.slug }));
}

export function generateMetadata({ params }) {
  const area = AREAS_BY_SLUG[params.slug];
  if (!area) return {};
  return {
    title: area.metaTitle,
    description: area.metaDescription,
    alternates: { canonical: `/areas/${area.slug}` },
    openGraph: buildOpenGraph({
      title: `${area.metaTitle} | MM Properties`,
      description: area.metaDescription,
      path: `/areas/${area.slug}`,
    }),
  };
}

export default async function AreaPage({ params }) {
  const area = AREAS_BY_SLUG[params.slug];
  if (!area) notFound();

  const allFlats = await getFlats({ includeDrafts: false }).catch(() => []);
  const areaFlats = allFlats.filter((f) => f.areaSlug === area.slug).slice(0, 3);
  const nearbyAreas = area.nearbySlugs.map((slug) => AREAS_BY_SLUG[slug]).filter(Boolean);

  return (
    <PageShell>
      <JsonLd
        data={buildServiceJsonLd({
          name: `Property Consulting in ${area.name}, Mumbai`,
          description: area.metaDescription,
          path: `/areas/${area.slug}`,
          areaServedName: `${area.name}, Mumbai`,
        })}
      />
      <JsonLd data={buildFaqJsonLd(area.faqs)} />

      <section className="section">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Areas', path: '/areas' },
              { name: area.name, path: `/areas/${area.slug}` },
            ]}
          />

          <div className="section-header">
            <span className="section-badge">{area.corridor} &bull; Mumbai Micro-Market</span>
            <h1 className="section-title">Property Guidance &amp; Flats in {area.name}</h1>
            <p className="section-subtitle">{area.tagline}</p>
          </div>

          <div className="quick-answer">
            <span className="quick-answer-label">Quick Answer &bull; {area.name} Overview</span>
            <p>{area.quickAnswer}</p>
          </div>

          <h2 style={{ fontSize: '28px', color: 'var(--primary)', marginBottom: '12px' }}>
            {area.name} East vs. West Comparison
          </h2>
          <p style={{ color: 'var(--text-light)', marginBottom: '16px', maxWidth: '720px' }}>
            Evaluate how transit, housing stock, and buyer due-diligence priorities differ across pockets in {area.name}.
          </p>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Pocket</th>
                  <th>Connectivity</th>
                  <th>Neighbourhood Profile</th>
                  <th>Key Buyer Check</th>
                </tr>
              </thead>
              <tbody>
                {area.eastVsWest.map((row) => (
                  <tr key={row.pocket}>
                    <td>
                      <strong>{row.pocket}</strong>
                    </td>
                    <td>{row.connectivity}</td>
                    <td>{row.character}</td>
                    <td>{row.buyerWatchout}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {areaFlats.length > 0 && (
            <section style={{ marginBottom: '40px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
                <h2 style={{ fontSize: '28px', color: 'var(--primary)' }}>
                  Available Verified Flats in {area.name}
                </h2>
                <Link href="/flats" className="btn-outline" style={{ padding: '10px 18px', fontSize: '14px' }}>
                  Browse All Flats &rarr;
                </Link>
              </div>
              <div className="content-grid-3">
                {areaFlats.map((flat) => (
                  <article key={flat.id} className="content-card" style={{ gap: '8px' }}>
                    <span className="section-badge" style={{ padding: 0, marginBottom: 0 }}>
                      {flat.bhk} &bull; {flat.status}
                    </span>
                    <h3 style={{ fontSize: '18px', color: 'var(--primary)' }}>
                      <Link href={`/flats/${flat.slug}`}>{flat.title}</Link>
                    </h3>
                    <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--secondary)' }}>
                      {flat.priceDisplay}{' '}
                      <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-light)' }}>
                        ({flat.carpetAreaSqft} sq.ft RERA carpet)
                      </span>
                    </div>
                    <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
                      <Link href={`/flats/${flat.slug}`} style={{ fontSize: '13px', fontWeight: 700, color: 'var(--primary)' }}>
                        View Flat &amp; Cost Sheet &rarr;
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          <div className="content-grid-2">
            <div className="content-card">
              <h2>Why Buyers Shortlist {area.name}</h2>
              <ul className="checklist">
                {area.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div style={{ marginTop: '12px' }}>
                <strong style={{ fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--primary)' }}>
                  Typical Configurations
                </strong>
                <div className="tag-pills" style={{ marginBottom: 0 }}>
                  {area.formats.map((format) => (
                    <span key={format} className="tag-pill">
                      {format}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="content-card">
              <h2>Pre-Purchase Checklist for {area.name}</h2>
              <ul className="checklist">
                {area.checklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <h2 style={{ fontSize: '28px', color: 'var(--primary)', marginBottom: '8px' }}>
            Frequently Asked Questions About Buying in {area.name}
          </h2>
          <div className="faq-static-list" style={{ marginBottom: '40px' }}>
            {area.faqs.map((faq) => (
              <article key={faq.question} className="faq-static-item">
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>

          {areaFlats.length > 0 && (
            <section style={{ marginBottom: '40px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
                <h2 style={{ fontSize: '28px', color: 'var(--primary)' }}>
                  Available Verified Flats in {area.name}
                </h2>
                <Link href="/flats" className="btn-outline" style={{ padding: '10px 18px', fontSize: '14px' }}>
                  Browse All Flats &rarr;
                </Link>
              </div>
              <div className="content-grid-3">
                {areaFlats.map((flat) => (
                  <article key={flat.id} className="content-card" style={{ gap: '8px' }}>
                    <span className="section-badge" style={{ padding: 0, marginBottom: 0 }}>
                      {flat.bhk} &bull; {flat.status}
                    </span>
                    <h3 style={{ fontSize: '18px', color: 'var(--primary)' }}>
                      <Link href={`/flats/${flat.slug}`}>{flat.title}</Link>
                    </h3>
                    <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--secondary)' }}>
                      {flat.priceDisplay}{' '}
                      <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-light)' }}>
                        ({flat.carpetAreaSqft} sq.ft RERA carpet)
                      </span>
                    </div>
                    <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
                      <Link href={`/flats/${flat.slug}`} style={{ fontSize: '13px', fontWeight: 700, color: 'var(--primary)' }}>
                        View Flat &amp; Cost Sheet &rarr;
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          <div className="content-grid-2">
            <div className="content-card">
              <h3>Compare Nearby Micro-Markets</h3>
              <div className="tag-pills" style={{ marginBottom: 0 }}>
                {nearbyAreas.map((nearby) => (
                  <Link key={nearby.slug} href={`/areas/${nearby.slug}`} className="tag-pill">
                    Flats in {nearby.name} &rarr;
                  </Link>
                ))}
              </div>
            </div>
            <div className="content-card">
              <h3>Helpful Tools, Guides &amp; Services</h3>
              <div className="tag-pills" style={{ marginBottom: 0 }}>
                <Link href="/services/fair-price-analysis" className="tag-pill">
                  Fair Price Analysis
                </Link>
                <Link href="/services/property-reports" className="tag-pill">
                  80-Point Property Report
                </Link>
                <Link href="/tools/stamp-duty-calculator" className="tag-pill">
                  Stamp Duty Calculator
                </Link>
                <Link href="/tools/carpet-area-calculator" className="tag-pill">
                  Carpet Area Calculator
                </Link>
                <Link href="/guides/maharera-verification-checklist-mumbai" className="tag-pill">
                  MahaRERA Check Guide
                </Link>
                <Link href="/guides/redevelopment-flat-buying-checklist-mumbai" className="tag-pill">
                  Redevelopment &amp; RERA Rules
                </Link>
                <Link href="/guides/resale-flat-buying-checklist-mumbai" className="tag-pill">
                  Resale Flat Checklist
                </Link>
              </div>
            </div>
          </div>

          <div className="cta-panel">
            <div>
              <h2>Looking for a vetted flat in {area.name}?</h2>
              <p>Get 3–5 handpicked options, carpet-area comparison, and MahaRERA due diligence from one dedicated advisor.</p>
            </div>
            <div className="cta-panel-actions">
              <Link href={`/contact#area=${encodeURIComponent(area.name)}`} className="btn-primary">
                Book {area.name} Consultation
              </Link>
              <a
                href={getWhatsAppUrl(`Hi MM Properties! I'm looking to buy a property in ${area.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                WhatsApp Advisor
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
