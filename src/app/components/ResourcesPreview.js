import Link from 'next/link';
import { FiArrowRight, FiBookOpen, FiSliders } from 'react-icons/fi';
import { getAllGuidesAndBlogs } from '@/lib/store';

const featuredTools = [
  {
    title: 'Mumbai Stamp Duty & GST Calculator',
    desc: 'Estimate 5%–6% Maharashtra stamp duty, ₹30,000 registration cap & GST.',
    href: '/tools/stamp-duty-calculator',
  },
  {
    title: 'RERA Carpet Area & Loading Checker',
    desc: 'Convert quoted saleable rates into true effective rate per RERA carpet sq.ft.',
    href: '/tools/carpet-area-calculator',
  },
  {
    title: 'Home Loan EMI & Down Payment Planner',
    desc: 'Model 10%–25% down payment slabs, monthly EMI & total interest outflow.',
    href: '/tools/home-loan-emi-calculator',
  },
];

const featuredGuides = [
  {
    title: 'Is MahaRERA Applicable to Redevelopment in Mumbai?',
    desc: 'Learn the >500 sq.m. / >8 units rule, rehab vs sale-wing checks & 8 key steps.',
    href: '/guides/redevelopment-flat-buying-checklist-mumbai',
  },
  {
    title: 'Stamp Duty & Registration Charges in Mumbai (2026)',
    desc: 'Compare male/joint vs sole female buyer rates with ₹1 Cr & ₹1.5 Cr examples.',
    href: '/guides/mumbai-stamp-duty-registration-charges',
  },
  {
    title: 'Dahisar vs. Borivali vs. Kandivali Buyer Guide',
    desc: 'Compare Western Railway fast-train access, Metro 2A/7 & micro-market trade-offs.',
    href: '/guides/dahisar-vs-borivali-vs-kandivali-buyers-guide',
  },
  {
    title: 'Resale Flat Buying Checklist in Mumbai',
    desc: 'Verify Share Certificate, Chain of Agreements, OC, Conveyance & ₹25,000 transfer cap.',
    href: '/guides/resale-flat-buying-checklist-mumbai',
  },
];

export default async function ResourcesPreview() {
  const allGuides = await getAllGuidesAndBlogs().catch(() => []);
  const displayGuides =
    allGuides.length > 0
      ? allGuides.slice(0, 4).map((g) => ({
          title: g.title,
          desc: g.metaDescription,
          href: `/guides/${g.slug}`,
          category: g.category || 'Buyer Guide',
        }))
      : featuredGuides;

  return (
    <section className="section section-alt" id="resources">
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Free Buyer Tools &amp; Guides</span>
          <h2 className="section-title">Verify the Numbers Before You Visit</h2>
          <p className="section-subtitle">
            Use our free Mumbai property calculators and MahaRERA due-diligence guides before paying a booking token.
          </p>
        </div>

        <div className="content-grid-3">
          {featuredTools.map((tool) => (
            <article key={tool.href} className="content-card">
              <span className="section-badge" style={{ padding: 0, marginBottom: 0 }}>
                <FiSliders aria-hidden="true" /> Calculator
              </span>
              <h3>{tool.title}</h3>
              <p>{tool.desc}</p>
              <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
                <Link href={tool.href} style={{ color: 'var(--secondary)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  Open Tool <FiArrowRight />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="content-grid-2" style={{ marginBottom: 0 }}>
          {displayGuides.map((guide) => (
            <article key={guide.href} className="content-card">
              <span className="section-badge" style={{ padding: 0, marginBottom: 0 }}>
                <FiBookOpen aria-hidden="true" /> {guide.category || 'Buyer Guide'}
              </span>
              <h3>{guide.title}</h3>
              <p>{guide.desc}</p>
              <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
                <Link href={guide.href} style={{ color: 'var(--secondary)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  Read Guide <FiArrowRight />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
