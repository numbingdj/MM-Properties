import Link from 'next/link';
import PageShell from '@/app/components/PageShell';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import JsonLd from '@/app/components/JsonLd';
import CarpetAreaCalculator from './CarpetAreaCalculator';
import { buildWebApplicationJsonLd, buildFaqJsonLd } from '@/lib/seo/schema';

export const metadata = {
  title: 'RERA Carpet Area & MOFA Loading Calculator Mumbai (2026)',
  description:
    'Convert quoted saleable/MOFA area to RERA carpet area, calculate builder loading %, and find true effective rate per sq. ft. for Mumbai flats.',
  alternates: { canonical: '/tools/carpet-area-calculator' },
};

const faqs = [
  {
    question: 'What is a typical carpet-to-saleable loading percentage in Mumbai?',
    answer:
      'In Mumbai residential towers, loading between RERA carpet area and quoted saleable/super built-up area commonly ranges from 28% to 45%+, depending on lobbies, amenities, refuge areas, and building design.',
  },
  {
    question: 'Why should I compare flats on RERA carpet rate rather than quoted rate?',
    answer:
      'A flat advertised at a lower per-sq-ft rate on saleable area can actually be more expensive per usable RERA carpet sq. ft. if its loading factor is higher.',
  },
];

export default function CarpetAreaPage() {
  return (
    <PageShell>
      <JsonLd
        data={buildWebApplicationJsonLd({
          name: 'RERA Carpet Area & Loading Calculator',
          description: metadata.description,
          path: '/tools/carpet-area-calculator',
        })}
      />
      <JsonLd data={buildFaqJsonLd(faqs)} />

      <section className="section">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Tools', path: '/tools' },
              { name: 'Carpet Area Calculator', path: '/tools/carpet-area-calculator' },
            ]}
          />
          <div className="section-header">
            <span className="section-badge">Fair Price Comparison Tool</span>
            <h1 className="section-title">RERA Carpet Area &amp; Loading Calculator</h1>
            <p className="section-subtitle">
              Reveal the true effective rate per usable RERA carpet sq. ft. before comparing two projects.
            </p>
          </div>

          <CarpetAreaCalculator />

          <h2 style={{ fontSize: '26px', color: 'var(--primary)', marginBottom: '12px' }}>
            Frequently Asked Questions
          </h2>
          <div className="faq-static-list" style={{ marginBottom: '28px' }}>
            {faqs.map((faq) => (
              <article key={faq.question} className="faq-static-item">
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>

          <div className="tag-pills">
            <Link href="/guides/carpet-area-vs-built-up-area-mumbai" className="tag-pill">
              Read Carpet Area Explained Guide &rarr;
            </Link>
            <Link href="/services/fair-price-analysis" className="tag-pill">
              Fair Price Analysis Service
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
