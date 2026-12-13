import { Suspense } from 'react';
import PageShell from '../components/PageShell';
import Breadcrumbs from '../components/Breadcrumbs';
import JsonLd from '../components/JsonLd';
import FlatsCatalogClient from './FlatsCatalogClient';
import { getFlats } from '@/lib/store';
import { buildCollectionPageJsonLd } from '@/lib/seo/schema';

export const revalidate = 60;

export const metadata = {
  title: 'Verified Flats for Sale in Dahisar, Borivali & Western Suburbs',
  description:
    'Browse MahaRERA-verified 1 BHK, 2 BHK, and 3 BHK flats in Dahisar, Borivali, Kandivali, Malad, and Mumbai Western Suburbs curated by MM Properties.',
  alternates: { canonical: '/flats' },
};

export default async function FlatsPage() {
  const flats = await getFlats({ includeDrafts: false });

  const schema = buildCollectionPageJsonLd({
    name: 'Verified Flats in Mumbai Western Suburbs',
    description: metadata.description,
    path: '/flats',
    items: flats.map((f) => ({ name: f.title, path: `/flats/${f.slug}` })),
  });

  return (
    <PageShell>
      <JsonLd data={schema} />
      <section className="section">
        <div className="container">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Flats', path: '/flats' }]} />

          <div className="section-header">
            <span className="section-badge">MahaRERA Verified Inventory</span>
            <h1 className="section-title">Curated Flats Across Mumbai’s Western Suburbs</h1>
            <p className="section-subtitle">
              Every listing is screened for RERA carpet area accuracy, Commencement / Occupation Certificate status, and fair market pricing.
            </p>
          </div>

          <Suspense fallback={<div style={{ padding: '24px 0', color: 'var(--text-light)' }}>Loading flats...</div>}>
            <FlatsCatalogClient initialFlats={flats} />
          </Suspense>
        </div>
      </section>
    </PageShell>
  );
}
