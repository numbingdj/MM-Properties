import Link from 'next/link';
import PageShell from '@/app/components/PageShell';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import JsonLd from '@/app/components/JsonLd';
import EmiCalculator from './EmiCalculator';
import { buildWebApplicationJsonLd, buildFaqJsonLd } from '@/lib/seo/schema';

export const metadata = {
  title: 'Home Loan EMI Calculator Mumbai (2026) — Down Payment & Interest',
  description:
    'Calculate monthly home loan EMI, 10%–25% RBI LTV down payment slabs, and total interest outflow for Mumbai flats. Free calculator by MM Properties.',
  alternates: { canonical: '/tools/home-loan-emi-calculator' },
};

const faqs = [
  {
    question: 'How much down payment should I keep ready when buying a flat in Mumbai?',
    answer:
      'Under RBI Loan-to-Value (LTV) guidelines, lenders typically finance up to 90% for loans up to ₹30 lakh (10% down payment), up to 80% for ₹30 lakh–₹75 lakh (20% down payment), and up to 75% above ₹75 lakh (25% down payment). Additionally, stamp duty, registration, GST, and advance society deposits usually require out-of-pocket funding.',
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
          name: 'Mumbai Home Loan EMI & Down Payment Calculator',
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
              { name: 'Home Loan & Down Payment Calculator', path: '/tools/home-loan-emi-calculator' },
            ]}
          />
          <div className="section-header">
            <span className="section-badge">Home Finance Planner</span>
            <h1 className="section-title">Home Loan EMI &amp; Down Payment Calculator</h1>
            <p className="section-subtitle">
              Calculate your upfront down payment, loan amount, monthly EMI, and total interest across 1–30 year tenures.
            </p>
          </div>

          <div className="quick-answer">
            <span className="quick-answer-label">Quick Answer &bull; Mumbai Down Payment Norms</span>
            <p>
              For most Mumbai Western Suburbs flats above ₹75 lakh, banks cap home loans at 75%–80% of the agreement value—meaning buyers typically plan <strong>20%–25% down payment</strong> plus statutory stamp duty, registration, and applicable GST.
            </p>
          </div>

          <EmiCalculator />

          <h2 style={{ fontSize: '26px', color: 'var(--primary)', marginBottom: '12px' }}>
            Standard Home Loan Down Payment Slabs (RBI LTV Guidelines)
          </h2>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Home Loan Amount Slab</th>
                  <th>Max Loan-to-Value (LTV)</th>
                  <th>Typical Minimum Down Payment</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Up to ₹30 Lakh</strong></td>
                  <td>Up to 90%</td>
                  <td>10% of property cost</td>
                </tr>
                <tr>
                  <td><strong>₹30 Lakh – ₹75 Lakh</strong></td>
                  <td>Up to 80%</td>
                  <td>20% of property cost</td>
                </tr>
                <tr>
                  <td><strong>Above ₹75 Lakh</strong></td>
                  <td>Up to 75%</td>
                  <td>25% of property cost</td>
                </tr>
              </tbody>
            </table>
          </div>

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
