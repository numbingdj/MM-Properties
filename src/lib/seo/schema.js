import { SITE_CONFIG, absoluteUrl } from '../site-config';

export const ORGANIZATION_ID = `${SITE_CONFIG.url}/#organization`;
export const WEBSITE_ID = `${SITE_CONFIG.url}/#website`;

export function buildOrganizationGraph() {
  const org = {
    '@type': ['RealEstateAgent', 'LocalBusiness'],
    '@id': ORGANIZATION_ID,
    name: SITE_CONFIG.brandName,
    description:
      'Mumbai property consulting for homebuyers across Dahisar, Borivali, Kandivali, Malad, Goregaon, Mira Road, Bhayander and Andheri West. MahaRERA-registered guidance for property shortlisting, due diligence and negotiation.',
    url: SITE_CONFIG.url,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl(SITE_CONFIG.logoPath),
    },
    image: absoluteUrl(SITE_CONFIG.ogImage),
    telephone: SITE_CONFIG.phoneE164,
    email: SITE_CONFIG.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.streetAddress,
      addressLocality: SITE_CONFIG.address.addressLocality,
      addressRegion: SITE_CONFIG.address.addressRegion,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.addressCountry,
    },
    areaServed: [
      { '@type': 'City', name: 'Mumbai' },
      { '@type': 'Place', name: 'Dahisar' },
      { '@type': 'Place', name: 'Borivali' },
      { '@type': 'Place', name: 'Kandivali' },
      { '@type': 'Place', name: 'Malad' },
      { '@type': 'Place', name: 'Goregaon' },
      { '@type': 'Place', name: 'Mira Road' },
      { '@type': 'Place', name: 'Bhayander' },
      { '@type': 'Place', name: 'Andheri West' },
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: SITE_CONFIG.officeHours.days,
      opens: SITE_CONFIG.officeHours.opens,
      closes: SITE_CONFIG.officeHours.closes,
    },
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'MahaRERA',
      value: SITE_CONFIG.mahareraId,
    },
    hasMap: SITE_CONFIG.googleProfileUrl,
    knowsAbout: [
      'Mumbai Real Estate',
      'MahaRERA Registration Verification',
      'RERA Carpet Area Calculation',
      'Maharashtra Stamp Duty and Registration',
      'Redevelopment Flats in Mumbai',
      'Dahisar Real Estate',
      'Borivali Real Estate',
      'Kandivali Real Estate',
      'Malad Real Estate',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE_CONFIG.phoneE164,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi', 'Marathi'],
    },
    priceRange: '₹₹₹',
  };

  if (SITE_CONFIG.sameAs.length > 0) {
    org.sameAs = SITE_CONFIG.sameAs;
  }

  const website = {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_CONFIG.url,
    name: SITE_CONFIG.brandName,
    description: SITE_CONFIG.tagline,
    inLanguage: 'en-IN',
    publisher: {
      '@id': ORGANIZATION_ID,
    },
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [org, website],
  };
}

export function buildBreadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildFaqJsonLd(faqs) {
  if (!Array.isArray(faqs) || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildServiceJsonLd({ name, description, path, areaServedName = 'Mumbai Western Suburbs' }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: absoluteUrl(path),
    serviceType: name,
    provider: {
      '@id': ORGANIZATION_ID,
    },
    areaServed: {
      '@type': 'Place',
      name: areaServedName,
    },
  };
}

export function buildArticleJsonLd({ title, description, path, datePublished, dateModified, keywords = [] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl(path),
    },
    image: absoluteUrl(SITE_CONFIG.ogImage),
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: SITE_CONFIG.brandName,
    },
    publisher: {
      '@id': ORGANIZATION_ID,
    },
    inLanguage: 'en-IN',
    keywords: keywords.join(', '),
  };
}

export function buildWebApplicationJsonLd({ name, description, path }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    description,
    url: absoluteUrl(path),
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
    provider: {
      '@id': ORGANIZATION_ID,
    },
  };
}

export function buildCollectionPageJsonLd({ name, description, path, items }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url: absoluteUrl(path),
    isPartOf: {
      '@id': WEBSITE_ID,
    },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.name,
        url: absoluteUrl(item.path),
      })),
    },
  };
}
