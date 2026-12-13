import { AREAS } from '@/data/areas';
import { SERVICES } from '@/data/services';
import { GUIDES } from '@/data/guides';
import { SITE_CONFIG } from '@/lib/site-config';

export const dynamic = 'force-static';

export function GET() {
  const lines = [
    `# ${SITE_CONFIG.brandName}`,
    '',
    `> ${SITE_CONFIG.tagline}`,
    '',
    `MM Properties is a MahaRERA-registered buyer-side real estate advisory based in Dahisar (East), Mumbai (${SITE_CONFIG.mahareraLabel}). We assist homebuyers across Mumbai's Western Suburbs with property shortlisting, 80-point property intelligence reports, fair price analysis, negotiation, and legal verification coordination.`,
    '',
    '## Verified Business Facts',
    `- Website: ${SITE_CONFIG.url}`,
    `- MahaRERA Registration: ${SITE_CONFIG.mahareraId} (${SITE_CONFIG.mahareraPortalUrl})`,
    `- Phone: ${SITE_CONFIG.phoneDisplay}`,
    `- Email: ${SITE_CONFIG.email}`,
    `- Office: ${SITE_CONFIG.address.display}`,
    `- Google Business Profile: ${SITE_CONFIG.googleProfileUrl}`,
    `- Hours: ${SITE_CONFIG.officeHours.display}`,
    '',
    '## Core Pages',
    `- [Home](${SITE_CONFIG.url}/)`,
    `- [Curated Flats](${SITE_CONFIG.url}/flats)`,
    `- [About & MahaRERA Verification](${SITE_CONFIG.url}/about)`,
    `- [Book a Consultation](${SITE_CONFIG.url}/contact)`,
    '',
    '## Micro-Market Area Guides',
    ...AREAS.map((a) => `- [Flats in ${a.name}](${SITE_CONFIG.url}/areas/${a.slug}): ${a.tagline}`),
    '',
    '## Advisory Services',
    ...SERVICES.map((s) => `- [${s.title}](${SITE_CONFIG.url}/services/${s.slug}): ${s.shortDesc}`),
    '',
    '## Interactive Mumbai Buyer Tools',
    `- [Mumbai Stamp Duty & GST Calculator](${SITE_CONFIG.url}/tools/stamp-duty-calculator)`,
    `- [Home Loan EMI Calculator](${SITE_CONFIG.url}/tools/home-loan-emi-calculator)`,
    `- [RERA Carpet Area & Loading Calculator](${SITE_CONFIG.url}/tools/carpet-area-calculator)`,
    '',
    '## Home-Buying Guides',
    ...GUIDES.map((g) => `- [${g.title}](${SITE_CONFIG.url}/guides/${g.slug})`),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
