import Link from 'next/link';
import PageShell from '../components/PageShell';
import Breadcrumbs from '../components/Breadcrumbs';
import JsonLd from '../components/JsonLd';
import { buildCollectionPageJsonLd } from '@/lib/seo/schema';

export const metadata = {
  title: 'Mumbai Home-Buyer Calculators & Tools',
  description:
    'Free interactive Mumbai property calculators: Stamp Duty & GST Calculator, Home Loan EMI Estimator, and RERA Carpet Area & Loading Calculator.',
  alternates: { canonical: '/tools' },
};

const tools = [
  {
    name: 'Mumbai Stamp Duty, Registration & GST Calculator',
    path: '/tools/stamp-duty-calculator',
    desc: 'Estimate Maharashtra stamp duty (male/joint vs. sole female concession), ₹30,000 registration cap, and GST for under-construction vs. OC-received flats.',
  },
  {
    name: 'Home Loan EMI & Down-Payment Estimator',
    path: '/tools/home-loan-emi-calculator',
    desc: 'Calculate monthly home loan EMI, total interest outflow, and upfront down payment across 1–30 year tenures.',
  },
  {
    name: 'RERA Carpet Area & Loading Calculator',
    path: '/tools/carpet-area-calculator',
    desc: 'Convert quoted saleable area rates into true effective cost per RERA carpet sq. ft. and spot high loading percentages.',
  },
];

export default function ToolsHubPage() {
  const schema = buildCollectionPageJsonLd({
    name: 'Mumbai Home-Buyer Calculators',
    description: metadata.description,
    path: '/tools',
    items: tools.map((t) => ({ name: t.name, path: t.path })),
  });

  return (
    <PageShell>
      <JsonLd data={schema} />
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Tools', path: '/tools' }]} />
          <div className="section-header">
            <span className="section-badge">Buyer Intelligence Tools</span>
            <h1 className="section-title">Mumbai Property Calculators</h1>
            <p className="section-subtitle">
              Verify true all-inclusive acquisition costs, carpet efficiency, and monthly EMI commitments before making an offer.
            </p>
          </div>

          <div className="content-grid-3">
            {tools.map((tool) => (
              <article key={tool.path} className="content-card">
                <h2>{tool.name}</h2>
                <p>{tool.desc}</p>
                <div style={{ marginTop: 'auto', paddingTop: '10px' }}>
                  <Link href={tool.path} className="btn-outline" style={{ width: '100%' }}>
                    Open Calculator &rarr;
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
