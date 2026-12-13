import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FaWhatsapp } from 'react-icons/fa';
import { FiCheckCircle, FiMapPin, FiPhone, FiCamera } from 'react-icons/fi';
import PageShell from '@/app/components/PageShell';
import Breadcrumbs from '@/app/components/Breadcrumbs';
import ConsultationForm from '@/app/components/ConsultationForm';
import JsonLd from '@/app/components/JsonLd';
import SharePropertyBar from '@/app/components/SharePropertyBar';
import PropertyGallery from '@/app/flats/PropertyGallery';
import FlatCostEstimator from '@/app/flats/FlatCostEstimator';
import styles from '@/app/flats/flats.module.css';
import { getFlatBySlug, getFlats } from '@/lib/store';
import { SITE_CONFIG, absoluteUrl, buildOpenGraph, getWhatsAppUrl } from '@/lib/site-config';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const flat = await getFlatBySlug(slug, { includeDrafts: false });
  if (!flat) return {};

  const title = `${flat.title} — ${flat.priceDisplay}`;
  const description = `${flat.bhk} flat in ${flat.locality || flat.areaName} (${flat.carpetAreaSqft} sq.ft RERA carpet) at ${flat.priceDisplay}. ${flat.status}.`;
  const cover = flat.imageUrl || flat.galleryImages?.[0] || SITE_CONFIG.ogImage;

  return {
    title,
    description,
    alternates: { canonical: `/flats/${flat.slug}` },
    openGraph: buildOpenGraph({
      title: `${title} | ${SITE_CONFIG.brandName}`,
      description,
      path: `/flats/${flat.slug}`,
      image: cover,
    }),
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_CONFIG.brandName}`,
      description,
      images: [absoluteUrl(cover)],
    },
  };
}

export default async function FlatDetailPage({ params }) {
  const { slug } = await params;
  const [flat, allFlats] = await Promise.all([
    getFlatBySlug(slug, { includeDrafts: false }),
    getFlats({ includeDrafts: false }).catch(() => []),
  ]);
  if (!flat) notFound();

  const similarFlats = allFlats.filter((f) => f.slug !== flat.slug).slice(0, 3);

  const cover = flat.imageUrl || flat.galleryImages?.[0] || '';
  const allImages = Array.from(
    new Set([flat.imageUrl, ...(flat.galleryImages || [])].filter(Boolean))
  );

  const effectiveRate =
    flat.priceLakhs && flat.carpetAreaSqft
      ? `₹${Math.round((flat.priceLakhs * 100000) / flat.carpetAreaSqft).toLocaleString('en-IN')} / sq.ft`
      : null;

  const whatsappMsg = `Hi MM Properties! I'm interested in "${flat.title}" (${flat.priceDisplay}, ${flat.carpetAreaSqft} sq.ft) in ${flat.locality || flat.areaName}. Please share floor plan & site visit details.`;

  const listingSchema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: flat.title,
    description:
      flat.description ||
      `${flat.bhk} flat in ${flat.locality || flat.areaName}, Mumbai (${flat.carpetAreaSqft} sq.ft RERA carpet area).`,
    url: absoluteUrl(`/flats/${flat.slug}`),
    datePosted: flat.createdAt,
    image: cover ? [absoluteUrl(cover)] : [absoluteUrl(SITE_CONFIG.ogImage)],
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: flat.priceLakhs ? flat.priceLakhs * 100000 : undefined,
      availability: 'https://schema.org/InStock',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: flat.locality || flat.areaName,
      addressLocality: 'Mumbai',
      addressRegion: 'Maharashtra',
      addressCountry: 'IN',
    },
  };

  const specs = [
    { label: 'Configuration', value: flat.bhk },
    { label: 'Quoted Price', value: flat.priceDisplay },
    { label: 'RERA Carpet Area', value: `${flat.carpetAreaSqft} sq. ft.` },
    ...(effectiveRate ? [{ label: 'Effective Carpet Rate', value: effectiveRate }] : []),
    { label: 'Status', value: flat.status },
    { label: 'Possession', value: flat.possession || 'On Request' },
    { label: 'MahaRERA / OC', value: flat.reraId || 'Verified on Request' },
    { label: 'Floor', value: flat.floor || 'Multiple Options' },
    { label: 'Parking', value: flat.parking || 'Available' },
    { label: 'Facing', value: flat.facing || 'Vastu Compliant' },
  ];

  return (
    <PageShell>
      <JsonLd data={listingSchema} />
      <section className="section">
        <div className="container" style={{ maxWidth: '1080px' }}>
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Flats', path: '/flats' },
              { name: flat.title, path: `/flats/${flat.slug}` },
            ]}
          />

          {/* Hero Showcase Card */}
          <div
            style={{
              borderRadius: '20px',
              padding: '32px',
              background: cover
                ? `linear-gradient(135deg, rgba(24,49,45,0.82), rgba(24,49,45,0.92)), url(${cover}) center/cover no-repeat`
                : 'linear-gradient(135deg, #18312d 0%, #24483f 100%)',
              color: '#fff',
              marginBottom: '32px',
              boxShadow: 'var(--shadow-lg)',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
              <span style={{ background: 'rgba(255,255,255,0.16)', padding: '5px 12px', borderRadius: '999px', fontSize: '12px', fontWeight: 600 }}>
                {flat.status}
              </span>
              <span style={{ background: 'rgba(202,166,106,0.24)', color: '#f4ede1', padding: '5px 12px', borderRadius: '999px', fontSize: '12px', fontWeight: 600 }}>
                {flat.bhk} &bull; {flat.carpetAreaSqft} sq.ft RERA Carpet
              </span>
              {flat.reraId && (
                <span style={{ background: 'rgba(57, 114, 91, 0.45)', color: '#ecfdf5', padding: '5px 12px', borderRadius: '999px', fontSize: '12px', fontWeight: 600 }}>
                  {flat.reraId}
                </span>
              )}
              <span style={{ background: 'rgba(255, 255, 255, 0.14)', color: '#f4ede1', padding: '5px 12px', borderRadius: '999px', fontSize: '12px', fontWeight: 600 }}>
                80-Pt Screened
              </span>
            </div>

            <h1 style={{ fontSize: 'clamp(26px, 4vw, 40px)', marginBottom: '10px', lineHeight: 1.18 }}>
              {flat.title}
            </h1>
            <p style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: 0.9, fontSize: '16px', marginBottom: '20px' }}>
              <FiMapPin /> {flat.locality || flat.areaName}, Mumbai
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
              <div>
                <div style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', opacity: 0.78 }}>
                  Indicative Price
                </div>
                <div style={{ fontSize: '34px', fontWeight: 700, fontFamily: 'var(--font-heading)', color: '#caa66a', lineHeight: 1.1 }}>
                  {flat.priceDisplay}
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <a
                  href={getWhatsAppUrl(whatsappMsg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track-whatsapp="true"
                  data-track-slug={flat.slug}
                  className="btn-primary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  <FaWhatsapp size={18} /> Request Floor Plan on WhatsApp
                </a>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="btn-outline"
                  style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.35)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  <FiPhone /> {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>

            <div className={styles.quickStats}>
              <div>
                <div className={styles.quickStatLabel}>RERA Carpet</div>
                <div className={styles.quickStatValue}>{flat.carpetAreaSqft} sq.ft</div>
              </div>
              {effectiveRate && (
                <div>
                  <div className={styles.quickStatLabel}>Effective Rate</div>
                  <div className={styles.quickStatValue}>{effectiveRate}</div>
                </div>
              )}
              <div>
                <div className={styles.quickStatLabel}>Possession</div>
                <div className={styles.quickStatValue}>{flat.possession || 'Immediate'}</div>
              </div>
              <div>
                <div className={styles.quickStatLabel}>Parking</div>
                <div className={styles.quickStatValue}>{flat.parking || 'Available'}</div>
              </div>
            </div>

            <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid rgba(255,255,255,0.14)' }}>
              <SharePropertyBar
                variant="dark"
                title={flat.title}
                path={`/flats/${flat.slug}`}
                summary={`${flat.bhk} in ${flat.locality || flat.areaName} (${flat.carpetAreaSqft} sq.ft RERA carpet) — ${flat.priceDisplay}`}
              />
            </div>
          </div>

          <div className={styles.detailGrid}>
            <div style={{ display: 'grid', gap: '24px' }}>
              {/* Interactive Photo Gallery or Request Image Card */}
              {allImages.length > 0 ? (
                <PropertyGallery images={allImages} title={flat.title} />
              ) : (
                <div
                  className="content-card"
                  style={{
                    background: 'linear-gradient(135deg, #f4ede1 0%, #faf9f6 100%)',
                    border: '1px dashed var(--gold)',
                    textAlign: 'center',
                    padding: '32px 24px',
                    alignItems: 'center',
                  }}
                >
                  <div
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '999px',
                      background: 'var(--primary)',
                      color: '#caa66a',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '8px',
                    }}
                  >
                    <FiCamera size={22} />
                  </div>
                  <h2 style={{ fontSize: '20px', color: 'var(--primary)', marginBottom: '6px' }}>
                    Property Photos Available on Request
                  </h2>
                  <p style={{ fontSize: '14px', color: 'var(--text-light)', maxWidth: '460px', marginBottom: '16px' }}>
                    Request verified flat photos, sample flat walkthrough video, and the exact RERA floor plan directly on WhatsApp.
                  </p>
                  <a
                    href={getWhatsAppUrl(
                      `Hi MM Properties! Please share actual flat photos, walkthrough video & floor plan for "${flat.title}" (${flat.bhk}, ${flat.carpetAreaSqft} sq.ft, ${flat.priceDisplay}) in ${flat.locality || flat.areaName}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-whatsapp="true"
                    data-track-slug={flat.slug}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '12px 22px',
                      borderRadius: '8px',
                      background: '#25d366',
                      color: '#fff',
                      fontSize: '14px',
                      fontWeight: 700,
                    }}
                  >
                    <FaWhatsapp size={18} /> Request Images on WhatsApp
                  </a>
                </div>
              )}

              {/* Key Specifications */}
              <div className="content-card">
                <h2 style={{ fontSize: '22px', color: 'var(--primary)', marginBottom: '16px' }}>Property Specifications</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px' }}>
                  {specs.map((spec) => (
                    <div key={spec.label} style={{ padding: '12px 14px', borderRadius: '10px', background: 'var(--bg)', border: '1px solid var(--border-light)' }}>
                      <div style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-light)', fontWeight: 700, marginBottom: '4px' }}>
                        {spec.label}
                      </div>
                      <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--primary)' }}>{spec.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <FlatCostEstimator priceLakhs={flat.priceLakhs} status={flat.status} />

              {/* Overview */}
              {flat.description && (
                <div className="content-card">
                  <h2 style={{ fontSize: '22px', color: 'var(--primary)', marginBottom: '12px' }}>Overview</h2>
                  <p style={{ fontSize: '15px', lineHeight: 1.75, color: 'var(--text)' }}>{flat.description}</p>
                </div>
              )}

              {/* Highlights */}
              {flat.highlights && flat.highlights.length > 0 && (
                <div className="content-card">
                  <h2 style={{ fontSize: '22px', color: 'var(--primary)', marginBottom: '12px' }}>MM Properties Verification Notes</h2>
                  <ul className="checklist">
                    {flat.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Amenities */}
              {flat.amenities && flat.amenities.length > 0 && (
                <div className="content-card">
                  <h2 style={{ fontSize: '22px', color: 'var(--primary)', marginBottom: '12px' }}>Amenities &amp; Features</h2>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {flat.amenities.map((amenity) => (
                      <span
                        key={amenity}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '8px 14px',
                          borderRadius: '999px',
                          background: 'var(--bg-off)',
                          fontSize: '13px',
                          fontWeight: 500,
                        }}
                      >
                        <FiCheckCircle style={{ color: 'var(--success)' }} /> {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="content-card">
                <h2 style={{ fontSize: '18px', color: 'var(--primary)', marginBottom: '10px' }}>Share This Flat With Family</h2>
                <p style={{ fontSize: '13px', color: 'var(--text-light)', marginBottom: '12px' }}>
                  Send this listing directly to co-buyers, family members, or your home loan advisor.
                </p>
                <SharePropertyBar
                  variant="bar"
                  title={flat.title}
                  path={`/flats/${flat.slug}`}
                  summary={`${flat.bhk} in ${flat.locality || flat.areaName} (${flat.carpetAreaSqft} sq.ft) — ${flat.priceDisplay}`}
                />
              </div>

              <div>
                <Link href="/flats" className="btn-outline">
                  &larr; Back to All Flats
                </Link>
              </div>
            </div>

            {/* Sidebar Enquiry Form */}
            <div id="flat-enquiry-form" className="content-card" style={{ position: 'sticky', top: '96px' }}>
              <h2 style={{ fontSize: '22px', color: 'var(--primary)', marginBottom: '6px' }}>
                Book a Site Visit or Price Check
              </h2>
              <p style={{ fontSize: '14px', color: 'var(--text-light)', marginBottom: '16px' }}>
                Get the exact cost sheet, RERA carpet plan, and comparable transactions in {flat.areaName}.
              </p>
              <ConsultationForm
                defaultLocation={flat.areaName}
                leadSource={`flat:${flat.slug}`}
              />
            </div>
          </div>

          {similarFlats.length > 0 && (
            <div style={{ marginTop: '48px', paddingTop: '36px', borderTop: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
                <h2 style={{ fontSize: '26px', color: 'var(--primary)' }}>Compare Other Verified Flats</h2>
                <Link href="/flats" className="btn-outline" style={{ padding: '10px 18px', fontSize: '14px' }}>
                  View All Flats &rarr;
                </Link>
              </div>
              <div className="content-grid-3">
                {similarFlats.map((item) => (
                  <article key={item.id} className="content-card" style={{ gap: '8px' }}>
                    <span className="section-badge" style={{ padding: 0, marginBottom: 0 }}>
                      {item.bhk} &bull; {item.areaName}
                    </span>
                    <h3 style={{ fontSize: '18px', color: 'var(--primary)' }}>
                      <Link href={`/flats/${item.slug}`}>{item.title}</Link>
                    </h3>
                    <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--secondary)' }}>
                      {item.priceDisplay}
                      <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-light)', marginLeft: '8px' }}>
                        {item.carpetAreaSqft} sq.ft
                      </span>
                    </div>
                    <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
                      <Link href={`/flats/${item.slug}`} style={{ fontSize: '13px', fontWeight: 700, color: 'var(--primary)' }}>
                        Inspect Listing &rarr;
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
