export const SITE_CONFIG = {
  brandName: 'MM Properties',
  legalName: 'MM Properties',
  tagline: 'Intelligent Property Consulting for Mumbai’s Western Suburbs',
  url: 'https://www.mmproperty.in',
  phoneDisplay: '+91 99694 01763',
  phoneE164: '+91-9969401763',
  phoneHref: 'tel:+919969401763',
  whatsappNumber: '919969401763',
  email: 'mmprops7@gmail.com',
  emailHref: 'mailto:mmprops7@gmail.com',
  mahareraId: 'A51800020919',
  mahareraLabel: 'MahaRERA Registration No: A51800020919',
  mahareraPortalUrl: 'https://maharera.maharashtra.gov.in/',
  address: {
    streetAddress: 'Shop No. 3, Shelter Bldg. No. 2, Opp. Sudhindra Nagar, Dahisar (E)',
    addressLocality: 'Mumbai',
    addressRegion: 'Maharashtra',
    postalCode: '400068',
    addressCountry: 'IN',
    display: 'Shop No. 3, Shelter Bldg. No. 2, Opp. Sudhindra Nagar, Dahisar (E), Mumbai 400068',
  },
  officeHours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '20:00',
    display: 'Monday – Saturday, 9:00 AM – 8:00 PM IST',
  },
  corridorSummary: 'Dahisar, Borivali, Kandivali, Malad, Goregaon, Mira Road, Bhayander & Andheri West',
  ogImage: '/og-image.png',
  logoPath: '/icon.svg',
  googleProfileUrl: 'https://share.google/HiCWXBu84atiUQueC',
  sameAs: ['https://share.google/HiCWXBu84atiUQueC'],
};

export function getWhatsAppUrl(message = "Hi MM Properties! I'm looking for property guidance in Mumbai.") {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function absoluteUrl(path = '/') {
  if (!path) return SITE_CONFIG.url;
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  return `${SITE_CONFIG.url}${path.startsWith('/') ? path : `/${path}`}`;
}

export function buildOpenGraph({
  title,
  description,
  path,
  type = 'website',
  publishedTime,
  modifiedTime,
  image,
}) {
  const ogImageUrl = image ? absoluteUrl(image) : absoluteUrl(SITE_CONFIG.ogImage);
  const og = {
    type,
    locale: 'en_IN',
    url: absoluteUrl(path),
    siteName: SITE_CONFIG.brandName,
    title,
    description,
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  };
  if (publishedTime) og.publishedTime = publishedTime;
  if (modifiedTime) og.modifiedTime = modifiedTime;
  return og;
}
