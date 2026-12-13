import { AREAS } from '@/data/areas';
import { SERVICES } from '@/data/services';
import { GUIDES } from '@/data/guides';
import { getAllGuidesAndBlogs, getFlats } from '@/lib/store';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const coreDate = new Date('2026-12-12');
  const [flats, guides] = await Promise.all([
    getFlats({ includeDrafts: false }).catch(() => []),
    getAllGuidesAndBlogs().catch(() => GUIDES),
  ]);

  const staticRoutes = [
    { url: SITE_CONFIG.url, lastModified: coreDate, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE_CONFIG.url}/flats`, lastModified: coreDate, changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_CONFIG.url}/areas`, lastModified: coreDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_CONFIG.url}/services`, lastModified: coreDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_CONFIG.url}/tools`, lastModified: coreDate, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_CONFIG.url}/tools/stamp-duty-calculator`, lastModified: coreDate, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_CONFIG.url}/tools/home-loan-emi-calculator`, lastModified: coreDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_CONFIG.url}/tools/carpet-area-calculator`, lastModified: coreDate, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${SITE_CONFIG.url}/guides`, lastModified: coreDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_CONFIG.url}/about`, lastModified: coreDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_CONFIG.url}/contact`, lastModified: coreDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_CONFIG.url}/privacy`, lastModified: coreDate, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_CONFIG.url}/terms`, lastModified: coreDate, changeFrequency: 'yearly', priority: 0.3 },
  ];

  const areaRoutes = AREAS.map((area) => ({
    url: `${SITE_CONFIG.url}/areas/${area.slug}`,
    lastModified: new Date(area.lastModified),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const serviceRoutes = SERVICES.map((service) => ({
    url: `${SITE_CONFIG.url}/services/${service.slug}`,
    lastModified: new Date(service.lastModified),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  const guideRoutes = guides.map((guide) => ({
    url: `${SITE_CONFIG.url}/guides/${guide.slug}`,
    lastModified: new Date(guide.dateModified),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const flatRoutes = flats.map((flat) => ({
    url: `${SITE_CONFIG.url}/flats/${flat.slug}`,
    lastModified: new Date(flat.updatedAt || flat.createdAt),
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  return [...staticRoutes, ...areaRoutes, ...serviceRoutes, ...guideRoutes, ...flatRoutes];
}
