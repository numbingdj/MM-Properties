import Link from 'next/link';
import PageShell from '@/app/components/PageShell';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import JsonLd from '@/app/components/JsonLd';
import StampDutyCalculator from './StampDutyCalculator';
import { buildWebApplicationJsonLd, buildFaqJsonLd } from '@/lib/seo/schema';

export const metadata = {
  title: 'Mumbai Stamp Duty & Registration Calculator 2026 (5% vs 6% + GST)',
  description:
    'Calculate exact 2026 Mumbai stamp duty (6% male/joint vs 5% sole female), ₹30,000 registration fee cap, and 0%–5% GST on ready or under-construction flats.',
  alternates: { canonical: '/tools/stamp-duty-calculator' },
};

const faqs = [
  {
    question: 'What is the current residential stamp duty rate in Mumbai?',
    answer:
      'In Mumbai (BMC limits), standard residential stamp duty is typically 6% (including 1% Metro Cess) for male or joint male-female ownership, and 5% for eligible sole female buyers under Maharashtra state concession rules. Always confirm prevailing IGR Maharashtra circulars at registration.',
  },
  {
    question: 'Do I pay GST on a ready-to-move flat with an Occupation Certificate (OC)?',
    answer:
      'No. Ready-to-move properties with a valid Occupation Certificate (OC) and secondary resale properties attract 0% GST. GST (typically 5% non-affordable or 1% affordable without ITC) applies only to under-construction units.',
  },
];

export default function StampDutyPage() {
  return (
    <PageShell>
      <JsonLd
        data={buildWebApplicationJsonLd({
          name: 'Mumbai Stamp Duty & GST Calculator',
          description: metadata.description,
          path: '/tools/stamp-duty-calculator',
        })}
      />
      <JsonLd data={buildFaqJsonLd(faqs)} />

      <section className="section">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Tools', path: '/tools' },
              { name: 'Stamp Duty Calculator', path: '/tools/stamp-duty-calculator' },
            ]}
          />
          <div className="section-header">
            <span className="section-badge">Mumbai Statutory Cost Estimator</span>
            <h1 className="section-title">Mumbai Stamp Duty &amp; GST Calculator</h1>
            <p className="section-subtitle">
              Estimate stamp duty, registration fee, and GST before finalizing your Mumbai property budget.
            </p>
          </div>

          <div className="quick-answer">
            <span className="quick-answer-label">Quick Reference</span>
            <p>
              For residential purchases within BMC Mumbai limits, factor 5%–6% Stamp Duty, up to ₹30,000 Registration Fee, and 0%–5% GST depending on whether the project holds an Occupation Certificate (OC).
            </p>
          </div>

          <StampDutyCalculator />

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
            <Link href="/guides/mumbai-stamp-duty-registration-charges" className="tag-pill">
              Read Complete Stamp Duty Guide &rarr;
            </Link>
            <Link href="/tools/carpet-area-calculator" className="tag-pill">
              Carpet Area Calculator
            </Link>
            <Link href="/tools/home-loan-emi-calculator" className="tag-pill">
              Home Loan EMI Calculator
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
