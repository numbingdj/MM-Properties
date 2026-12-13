import { SITE_CONFIG } from '@/lib/site-config';

export default function manifest() {
  return {
    name: SITE_CONFIG.brandName,
    short_name: SITE_CONFIG.brandName,
    description: 'Independent property consulting across Mumbai Western Suburbs.',
    start_url: '/',
    display: 'standalone',
    background_color: '#faf9f6',
    theme_color: '#18312d',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any maskable',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any maskable',
      },
    ],
  };
}
