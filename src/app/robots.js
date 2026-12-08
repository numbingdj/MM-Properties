import { SITE_CONFIG } from '@/lib/site-config';

export default function robots() {
  return {
    rules: [
      {
        userAgent: ['Googlebot', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'Applebot-Extended'],
        allow: '/',
        disallow: ['/api/'],
      },
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/'],
      },
    ],
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
    host: SITE_CONFIG.url,
  };
}
