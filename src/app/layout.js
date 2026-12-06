import "./globals.css";

export const metadata = {
  metadataBase: new URL('https://mmproperty.in'),
  alternates: {
    canonical: '/',
  },
  title: {
    default: 'MM Properties — Intelligent Property Consulting | Western Suburbs Expert',
    template: '%s | MM Properties'
  },
  description: 'Mumbai\'s smartest property consulting service. Expert guidance for buying flats in Dahisar, Borivali, Kandivali & Malad. RERA verified. 500+ families helped. Book your free consultation today.',
  keywords: [
    'real estate agent Mumbai',
    'property consultant Mumbai',
    'flats in Borivali',
    'flats in Kandivali',
    'flats in Dahisar',
    'flats in Malad',
    'property dealer Western suburbs Mumbai',
    'RERA verified projects Mumbai',
    'buy flat Mumbai',
    '2 BHK Mumbai',
    '3 BHK Mumbai Western suburbs',
    'new projects Borivali',
    'new projects Kandivali',
    'property for sale Mumbai',
    'real estate consultant Mumbai',
    'home buying guide Mumbai',
    'metro line property Mumbai',
  ],
  authors: [{ name: 'MM Properties' }],
  creator: 'MM Properties',
  publisher: 'MM Properties',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://mmproperty.in',
    siteName: 'MM Properties',
    title: 'MM Properties — Intelligent Property Consulting | Western Suburbs Expert',
    description: 'Mumbai\'s smartest property consulting service. Expert guidance for buying flats in Dahisar, Borivali, Kandivali & Malad.',
    images: [{
      url: '/og-image.svg',
      width: 1200,
      height: 630,
      alt: 'MM Properties - Intelligent Property Consulting',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MM Properties — Intelligent Property Consulting',
    description: 'Expert guidance for buying property in Mumbai\'s Western Suburbs. 500+ families helped.',
    images: ['/og-image.svg'],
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
    icon: '/icon.svg',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['RealEstateAgent', 'LocalBusiness'],
  name: 'MM Properties',
  description: 'Mumbai\'s smartest property consulting service specializing in Western Suburbs - Dahisar, Borivali, Kandivali & Malad.',
  url: 'https://mmproperty.in',
  telephone: '+91-9969401763',
  email: 'mmprops7@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Shop No. 3, Shelter Bldg. No. 2, Opp. Sudhindra Nagar, Dahisar (E)',
    addressLocality: 'Mumbai',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
    postalCode: '400068',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: '19.2183',
    longitude: '72.8478',
  },
  areaServed: [
    { '@type': 'City', name: 'Mumbai' },
    { '@type': 'Place', name: 'Dahisar' },
    { '@type': 'Place', name: 'Borivali' },
    { '@type': 'Place', name: 'Kandivali' },
    { '@type': 'Place', name: 'Malad' },
  ],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '20:00',
  },
  priceRange: '₹₹₹',
  sameAs: [],
  identifier: 'MahaRERA A51800020919',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://mmproperty.in" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                { '@type': 'Question', name: 'Do you charge brokerage from buyers?', acceptedAnswer: { '@type': 'Answer', text: 'No. In primary market (new projects), our fees are paid by the developer. For resale properties, standard market brokerage applies but with added legal due diligence.' } },
                { '@type': 'Question', name: "Why shouldn't I just go directly to the builder's sales office?", acceptedAnswer: { '@type': 'Answer', text: "A builder's sales team sells at the highest possible price. MM Properties consultants represent YOU — we compare projects objectively, highlight red flags, and negotiate better deals." } },
                { '@type': 'Question', name: 'Which areas in the Western Suburbs do you cover?', acceptedAnswer: { '@type': 'Answer', text: 'Our core expertise lies in the Dahisar to Malad corridor. We also assist clients in Goregaon, Mira Road, Bhayander, and Andheri.' } },
                { '@type': 'Question', name: "How does your Fair Price Analysis work?", acceptedAnswer: { '@type': 'Answer', text: 'We pull data on recent actual transactions in that specific micro-market, analyze carpet area efficiency, floor premiums, and hidden charges to determine exact property value.' } },
                { '@type': 'Question', name: 'Do you help with home loans and legal verification?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. We have RERA-registered lawyers for legal checks and banking partners for the lowest home loan interest rates.' } },
              ]
            })
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}
