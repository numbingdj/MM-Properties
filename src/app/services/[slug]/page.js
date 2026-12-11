import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageShell from '@/app/components/PageShell';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import JsonLd from '@/app/components/JsonLd';
import { SERVICES, SERVICES_BY_SLUG } from '@/data/services';
import { AREAS } from '@/data/areas';
import { buildServiceJsonLd, buildFaqJsonLd } from '@/lib/seo/schema';
import { buildOpenGraph, getWhatsAppUrl } from '@/lib/site-config';

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }) {
  const service = SERVICES_BY_SLUG[params.slug];
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: buildOpenGraph({
      title: `${service.metaTitle} | MM Properties`,
      description: service.metaDescription,
      path: `/services/${service.slug}`,
    }),
  };
}

export default function ServicePage({ params }) {
  const service = SERVICES_BY_SLUG[params.slug];
  if (!service) notFound();

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <PageShell>
      <JsonLd
        data={buildServiceJsonLd({
          name: service.title,
          description: service.metaDescription,
          path: `/services/${service.slug}`,
        })}
      />
      <JsonLd data={buildFaqJsonLd(service.faqs)} />

      <section className="section">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Services', path: '/services' },
              { name: service.title, path: `/services/${service.slug}` },
            ]}
          />

          <div className="section-header">
            <span className="section-badge">MM Properties Advisory</span>
            <h1 className="section-title">{service.title}</h1>
            <p className="section-subtitle">{service.shortDesc}</p>
          </div>

          <div className="quick-answer">
            <span className="quick-answer-label">Service Overview</span>
            <p>{service.quickAnswer}</p>
          </div>

          <div className="content-grid-2">
            <div className="content-card">
              <h2>Who This Is Best For</h2>
              <ul className="checklist">
                {service.idealFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="content-card">
              <h2>What You Receive</h2>
              <ul className="checklist">
                {service.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {service.inspectionCategories && (
            <>
              <h2 style={{ fontSize: '28px', color: 'var(--primary)', marginBottom: '12px' }}>
                Inside Our 80-Point Property Audit Framework
              </h2>
              <div className="data-table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Audit Category</th>
                      <th>Key Checkpoints Assessed</th>
                    </tr>
                  </thead>
                  <tbody>
                    {service.inspectionCategories.map((row) => (
                      <tr key={row.category}>
                        <td>
                          <strong>{row.category}</strong>
                        </td>
                        <td>{row.items}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          <h2 style={{ fontSize: '28px', color: 'var(--primary)', marginBottom: '16px' }}>How It Works</h2>
          <div className="content-grid-3" style={{ marginBottom: '40px' }}>
            {service.process.map((item) => (
              <article key={item.step} className="content-card">
                <span className="section-badge" style={{ padding: 0, marginBottom: 0 }}>
                  Step {item.step}
                </span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </article>
            ))}
          </div>

          <h2 style={{ fontSize: '28px', color: 'var(--primary)', marginBottom: '8px' }}>
            Frequently Asked Questions
          </h2>
          <div className="faq-static-list" style={{ marginBottom: '40px' }}>
            {service.faqs.map((faq) => (
              <article key={faq.question} className="faq-static-item">
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>

          <div className="content-grid-2">
            <div className="content-card">
              <h3>Explore Other Services</h3>
              <div className="tag-pills" style={{ marginBottom: 0 }}>
                {otherServices.map((item) => (
                  <Link key={item.slug} href={`/services/${item.slug}`} className="tag-pill">
                    {item.title} &rarr;
                  </Link>
                ))}
              </div>
            </div>
            <div className="content-card">
              <h3>Western Suburbs Covered</h3>
              <div className="tag-pills" style={{ marginBottom: 0 }}>
                {AREAS.slice(0, 6).map((area) => (
                  <Link key={area.slug} href={`/areas/${area.slug}`} className="tag-pill">
                    {area.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="cta-panel">
            <div>
              <h2>Discuss {service.title} for your shortlisted property</h2>
              <p>Book a free consultation or send your project/unit details directly on WhatsApp.</p>
            </div>
            <div className="cta-panel-actions">
              <Link href="/contact" className="btn-primary">
                Discuss Your Requirements
              </Link>
              <a
                href={getWhatsAppUrl(`Hi MM Properties! I would like help with ${service.title}.`)}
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
