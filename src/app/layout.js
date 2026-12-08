import './globals.css';
import Analytics from './components/Analytics';
import JsonLd from './components/JsonLd';
import { SITE_CONFIG } from '@/lib/site-config';
import { buildOrganizationGraph } from '@/lib/seo/schema';

export const metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  alternates: {
    canonical: '/',
  },
  title: {
    default: 'MM Properties — Intelligent Property Consulting | Mumbai Western Suburbs',
    template: '%s | MM Properties',
  },
  description:
    'Mumbai property consulting for buyers across Dahisar, Borivali, Kandivali, Malad, Goregaon, Mira Road, Bhayander and Andheri West. MahaRERA-registered guidance for shortlisting, fair price checks and negotiation.',
  keywords: [
    'property consultant Mumbai',
    'real estate agent Western Suburbs Mumbai',
    'flats in Dahisar',
    'flats in Borivali',
    'flats in Kandivali',
    'flats in Malad',
    'flats in Goregaon',
    'flats in Mira Road',
    'MahaRERA verified consultant Mumbai',
    'fair price analysis Mumbai flat',
    'Mumbai stamp duty calculator',
  ],
  authors: [{ name: SITE_CONFIG.brandName }],
  creator: SITE_CONFIG.brandName,
  publisher: SITE_CONFIG.brandName,
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.brandName,
    title: 'MM Properties — Intelligent Property Consulting | Mumbai Western Suburbs',
    description:
      'Independent buyer-side property consulting across Mumbai’s Western Suburbs with MahaRERA-registered guidance.',
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: 'MM Properties — Intelligent Property Consulting for Mumbai Western Suburbs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MM Properties — Intelligent Property Consulting',
    description:
      'Independent property consulting across Mumbai’s Western Suburbs, with MahaRERA-registered guidance.',
    images: [SITE_CONFIG.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: SITE_CONFIG.logoPath,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <JsonLd data={buildOrganizationGraph()} />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
