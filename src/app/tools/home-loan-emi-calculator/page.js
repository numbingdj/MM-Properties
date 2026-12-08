import Link from 'next/link';
import PageShell from '@/app/components/PageShell';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import JsonLd from '@/app/components/JsonLd';
import EmiCalculator from './EmiCalculator';
import { buildWebApplicationJsonLd, buildFaqJsonLd } from '@/lib/seo/schema';

export const metadata = {
  title: 'Mumbai Home Loan EMI & Down-Payment Calculator',
  description:
    'Estimate your monthly home loan EMI, total interest, and 20% down-payment requirement for buying a flat in Mumbai Western Suburbs.',
  alternates: { canonical: '/tools/home-loan-emi-calculator' },
};

const faqs = [
  {
    question: 'How much down payment should I keep ready when buying a flat in Mumbai?',
    answer:
      'Banks generally fund up to 75%–80% of the property’s eligible Agreement Value depending on ticket size and RBI LTV slabs. Additionally, stamp duty, registration, GST, and advance society deposits usually require out-of-pocket funding.',
  },
  {
    question: 'Does MM Properties assist with home loan coordination?',
    answer:
      'Yes. We help you compare sanction terms and connect with banking partners alongside your property shortlisting and legal checks.',
  },
];

export default function EmiPage() {
  return (
    <PageShell>
      <JsonLd
        data={buildWebApplicationJsonLd({
          name: 'Mumbai Home Loan EMI Calculator',
          description: metadata.description,
          path: '/tools/home-loan-emi-calculator',
        })}
      />
      <JsonLd data={buildFaqJsonLd(faqs)} />

      <section className="section">
        <div className="container">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Tools', path: '/tools' },
              { name: 'Home Loan EMI Calculator', path: '/tools/home-loan-emi-calculator' },
            ]}
          />
          <div className="section-header">
            <span className="section-badge">Home Finance Planner</span>
            <h1 className="section-title">Home Loan EMI Calculator</h1>
            <p className="section-subtitle">
              Model your monthly EMI, down payment, and total interest across different loan tenures.
            </p>
          </div>

          <EmiCalculator />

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
            <Link href="/tools/stamp-duty-calculator" className="tag-pill">
              Stamp Duty &amp; GST Calculator &rarr;
            </Link>
            <Link href="/guides/hidden-costs-buying-flat-mumbai" className="tag-pill">
              Hidden Costs Checklist
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
