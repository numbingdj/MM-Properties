import Link from 'next/link';
import PageShell from '../components/PageShell';
import Breadcrumbs from '../components/Breadcrumbs';
import JsonLd from '../components/JsonLd';
import { getAllGuidesAndBlogs } from '@/lib/store';
import { buildCollectionPageJsonLd } from '@/lib/seo/schema';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Mumbai Home-Buying Guides & Checklists',
  description:
    'Practical Mumbai real-estate guides covering MahaRERA checks, Stamp Duty & GST, Dahisar vs Borivali comparison, carpet area, resale & redevelopment rules.',
  alternates: { canonical: '/guides' },
};

export default async function GuidesHubPage() {
  const guides = await getAllGuidesAndBlogs();
  const schema = buildCollectionPageJsonLd({
    name: 'Mumbai Home-Buying Guides',
    description: metadata.description,
    path: '/guides',
    items: guides.map((g) => ({ name: g.title, path: `/guides/${g.slug}` })),
  });

  return (
    <PageShell>
      <JsonLd data={schema} />
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides' }]} />
          <div className="section-header">
            <span className="section-badge">Buyer Knowledge Hub</span>
            <h1 className="section-title">Mumbai Home-Buying Guides</h1>
            <p className="section-subtitle">
              Document-led guides explaining MahaRERA verification, stamp duty, carpet area rules, redevelopment risks, and Western Suburbs trade-offs.
            </p>
          </div>

          <div className="content-grid-2">
            {guides.map((guide) => (
              <article key={guide.slug} className="content-card">
                <span className="section-badge" style={{ padding: 0, marginBottom: 0 }}>
                  {guide.category} &bull; {guide.readTime}
                </span>
                <h2>{guide.title}</h2>
                <p>{guide.metaDescription}</p>
                <div style={{ marginTop: 'auto', paddingTop: '10px' }}>
                  <Link href={`/guides/${guide.slug}`} className="btn-outline">
                    Read Guide &rarr;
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
