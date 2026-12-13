import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell from '@/app/components/PageShell';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import JsonLd from '@/app/components/JsonLd';
import SharePropertyBar from '@/app/components/SharePropertyBar';
import { getFlats, getGuideOrBlogBySlug } from '@/lib/store';
import { AREAS_BY_SLUG } from '@/data/areas';
import { SERVICES_BY_SLUG } from '@/data/services';
import { buildArticleJsonLd, buildFaqJsonLd } from '@/lib/seo/schema';
import { SITE_CONFIG, buildOpenGraph, getWhatsAppUrl } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

function RichInlineText({ text }) {
  const str = String(text ?? '');
  const tokens = str.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {tokens.map((part, idx) => {
        if (!part) return null;
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return <strong key={idx}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return <em key={idx}>{part.slice(1, -1)}</em>;
        }
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={idx}
              style={{
                background: 'var(--bg-off)',
                padding: '1px 5px',
                borderRadius: '4px',
                fontSize: '0.9em',
              }}
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (linkMatch) {
          const [, label, href] = linkMatch;
          if (href.startsWith('/')) {
            return (
              <Link key={idx} href={href} style={{ color: 'var(--secondary)', fontWeight: 600, textDecoration: 'underline' }}>
                {label}
              </Link>
            );
          }
          return (
            <a
              key={idx}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--secondary)', fontWeight: 600, textDecoration: 'underline' }}
            >
              {label}
            </a>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </>
  );
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const guide = await getGuideOrBlogBySlug(slug);
  if (!guide) return {};
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    keywords: guide.keywords,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: buildOpenGraph({
      title: `${guide.metaTitle} | MM Properties`,
      description: guide.metaDescription,
      path: `/guides/${guide.slug}`,
      type: 'article',
      publishedTime: guide.datePublished,
      modifiedTime: guide.dateModified,
      image: guide.coverImage || SITE_CONFIG.ogImage,
    }),
  };
}

export default async function GuideDetailPage({ params }) {
  const { slug } = await params;
  const [guide, allFlats] = await Promise.all([
    getGuideOrBlogBySlug(slug),
    getFlats({ includeDrafts: false }).catch(() => []),
  ]);
  if (!guide) notFound();

  const relatedAreas = guide.relatedAreas.map((slug) => AREAS_BY_SLUG[slug]).filter(Boolean);
  const relatedServices = guide.relatedServices.map((slug) => SERVICES_BY_SLUG[slug]).filter(Boolean);
  const matchingFlats = allFlats
    .filter((f) => guide.relatedAreas.includes(f.areaSlug))
    .slice(0, 2);

  return (
    <PageShell>
      <JsonLd
        data={buildArticleJsonLd({
          title: guide.title,
          description: guide.metaDescription,
          path: `/guides/${guide.slug}`,
          datePublished: guide.datePublished,
          dateModified: guide.dateModified,
          keywords: guide.keywords,
        })}
      />
      <JsonLd data={buildFaqJsonLd(guide.faqs)} />

      <section className="section">
        <div className="container" style={{ maxWidth: '880px' }}>
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Guides', path: '/guides' },
              { name: guide.shortTitle, path: `/guides/${guide.slug}` },
            ]}
          />

          <header className="section-header" style={{ maxWidth: '100%' }}>
            <span className="section-badge">
              {guide.category} &bull; {guide.readTime}
            </span>
            <h1 className="section-title" style={{ maxWidth: '100%' }}>
              {guide.title}
            </h1>
            <p className="section-subtitle" style={{ maxWidth: '100%' }}>
              Prepared by {SITE_CONFIG.brandName} ({SITE_CONFIG.mahareraLabel}) &bull; Updated {guide.dateModified}
            </p>
            <div style={{ marginTop: '14px' }}>
              <SharePropertyBar
                variant="bar"
                title={guide.title}
                path={`/guides/${guide.slug}`}
                summary={guide.metaDescription}
              />
            </div>
          </header>

          <div className="quick-answer">
            <span className="quick-answer-label">Quick Answer</span>
            <p>{guide.quickAnswer}</p>
          </div>

          {guide.coverImage && (
            <div style={{ borderRadius: '14px', overflow: 'hidden', marginBottom: '28px', maxHeight: '380px' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={guide.coverImage}
                alt={guide.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
          )}

          <article style={{ display: 'grid', gap: '32px' }}>
            {guide.sections.map((section) => (
              <section key={section.heading}>
                <h2 style={{ fontSize: '28px', color: 'var(--primary)', marginBottom: '12px' }}>
                  <RichInlineText text={section.heading} />
                </h2>
                {Array.isArray(section.blocks) && section.blocks.length > 0 ? (
                  section.blocks.map((block, bIdx) => {
                    if (block.type === 'subheading') {
                      return (
                        <h3 key={bIdx} style={{ fontSize: '20px', color: 'var(--primary-light)', margin: '18px 0 10px' }}>
                          <RichInlineText text={block.text} />
                        </h3>
                      );
                    }
                    if (block.type === 'paragraph') {
                      return (
                        <p key={bIdx} style={{ fontSize: '16px', lineHeight: 1.75, color: 'var(--text)', marginBottom: '14px' }}>
                          <RichInlineText text={block.text} />
                        </p>
                      );
                    }
                    if (block.type === 'bullets') {
                      return (
                        <div key={bIdx} className="content-card" style={{ marginTop: '12px', marginBottom: '14px' }}>
                          <ul className="checklist">
                            {block.items.map((bullet, idx) => (
                              <li key={idx}>
                                <RichInlineText text={bullet} />
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    }
                    if (block.type === 'table' && block.table) {
                      return (
                        <div key={bIdx} className="data-table-wrap" style={{ marginBottom: '16px' }}>
                          <table className="data-table">
                            <thead>
                              <tr>
                                {block.table.headers.map((header) => (
                                  <th key={header}><RichInlineText text={header} /></th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {block.table.rows.map((row, idx) => (
                                <tr key={idx}>
                                  {row.map((cell, cellIdx) => (
                                    <td key={cellIdx}>
                                      {cellIdx === 0 ? <strong><RichInlineText text={cell} /></strong> : <RichInlineText text={cell} />}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      );
                    }
                    return null;
                  })
                ) : (
                  <>
                    {section.paragraphs &&
                      section.paragraphs.map((text) => (
                        <p key={text} style={{ fontSize: '16px', lineHeight: 1.75, color: 'var(--text)', marginBottom: '14px' }}>
                          <RichInlineText text={text} />
                        </p>
                      ))}
                    {section.bullets && (
                      <div className="content-card" style={{ marginTop: '12px' }}>
                        <ul className="checklist">
                          {section.bullets.map((bullet) => (
                            <li key={bullet}><RichInlineText text={bullet} /></li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {section.table && (
                      <div className="data-table-wrap">
                        <table className="data-table">
                          <thead>
                            <tr>
                              {section.table.headers.map((header) => (
                                <th key={header}>{header}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {section.table.rows.map((row, idx) => (
                              <tr key={idx}>
                                {row.map((cell, cellIdx) => (
                                  <td key={cellIdx}>{cellIdx === 0 ? <strong>{cell}</strong> : cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </>
                )}
              </section>
            ))}
          </article>

          {guide.faqs && guide.faqs.length > 0 && (
            <section style={{ marginTop: '40px' }}>
              <h2 style={{ fontSize: '26px', color: 'var(--primary)', marginBottom: '12px' }}>
                Frequently Asked Questions
              </h2>
              <div className="faq-static-list">
                {guide.faqs.map((faq) => (
                  <article key={faq.question} className="faq-static-item">
                    <h3>{faq.question}</h3>
                    <p>{faq.answer}</p>
                  </article>
                ))}
              </div>
            </section>
          )}

          <div className="content-grid-2" style={{ marginTop: '40px' }}>
            <div className="content-card">
              <h3>Related Suburbs</h3>
              <div className="tag-pills" style={{ marginBottom: 0 }}>
                {relatedAreas.map((area) => (
                  <Link key={area.slug} href={`/areas/${area.slug}`} className="tag-pill">
                    Flats in {area.name}
                  </Link>
                ))}
              </div>
            </div>
            <div className="content-card">
              <h3>Related Tools &amp; Services</h3>
              <div className="tag-pills" style={{ marginBottom: 0 }}>
                <Link href="/flats" className="tag-pill">
                  Browse Verified Flats
                </Link>
                <Link href="/tools/stamp-duty-calculator" className="tag-pill">
                  Stamp Duty Calculator
                </Link>
                <Link href="/tools/home-loan-emi-calculator" className="tag-pill">
                  Home Loan EMI Calculator
                </Link>
                {relatedServices.map((service) => (
                  <Link key={service.slug} href={`/services/${service.slug}`} className="tag-pill">
                    {service.title}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {matchingFlats.length > 0 && (
            <section style={{ marginTop: '36px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
                <h2 style={{ fontSize: '24px', color: 'var(--primary)' }}>
                  Relevant Verified Flats
                </h2>
                <Link href="/flats" style={{ fontSize: '14px', fontWeight: 700, color: 'var(--secondary)' }}>
                  View All Flats &rarr;
                </Link>
              </div>
              <div className="content-grid-2">
                {matchingFlats.map((flat) => (
                  <article key={flat.id} className="content-card" style={{ gap: '8px' }}>
                    <span className="section-badge" style={{ padding: 0, marginBottom: 0 }}>
                      {flat.bhk} &bull; {flat.areaName} &bull; {flat.status}
                    </span>
                    <h3 style={{ fontSize: '18px', color: 'var(--primary)' }}>
                      <Link href={`/flats/${flat.slug}`}>{flat.title}</Link>
                    </h3>
                    <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--secondary)' }}>
                      {flat.priceDisplay} &middot; {flat.carpetAreaSqft} sq.ft RERA
                    </div>
                    <div style={{ marginTop: 'auto', paddingTop: '6px' }}>
                      <Link href={`/flats/${flat.slug}`} style={{ fontSize: '13px', fontWeight: 700, color: 'var(--primary)' }}>
                        Inspect Flat &amp; Cost Sheet &rarr;
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          <div className="cta-panel">
            <div>
              <h2>Need help verifying a specific Mumbai project?</h2>
              <p>Share the project name or cost sheet with an MM Properties advisor for an objective review.</p>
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
