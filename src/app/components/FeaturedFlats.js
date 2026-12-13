import Link from 'next/link';
import { FiArrowRight, FiMapPin, FiMaximize2, FiCheckCircle, FiCamera } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { getFlats } from '@/lib/store';
import { getWhatsAppUrl } from '@/lib/site-config';

export default async function FeaturedFlats() {
  const allFlats = await getFlats({ includeDrafts: false }).catch(() => []);
  if (!allFlats || allFlats.length === 0) return null;

  const featured = allFlats.filter((f) => f.featured);
  const picks = (featured.length > 0 ? featured : allFlats).slice(0, 3);

  return (
    <section className="section" id="featured-flats">
      <div className="container">
        <div
          className="section-header"
          style={{
            maxWidth: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '20px',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <span className="section-badge">MahaRERA Screened Inventory</span>
            <h2 className="section-title">Featured Flats Across the Western Suburbs</h2>
            <p className="section-subtitle">
              Handpicked 1, 2 &amp; 3 BHK homes screened for RERA carpet accuracy, clear title, and fair price benchmarks.
            </p>
          </div>
          <Link href="/flats" className="btn-outline" style={{ whiteSpace: 'nowrap' }}>
            Browse All Flats <FiArrowRight />
          </Link>
        </div>

        <div className="content-grid-3">
          {picks.map((flat) => {
            const cover = flat.imageUrl || flat.galleryImages?.[0] || '';
            return (
              <article
                key={flat.id}
                className="content-card"
                style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              >
                <div
                  style={{
                    minHeight: '165px',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    color: '#fff',
                    position: 'relative',
                    background: cover
                      ? `linear-gradient(180deg, rgba(24,49,45,0.35), rgba(24,49,45,0.88)), url(${cover}) center/cover no-repeat`
                      : 'linear-gradient(135deg, #18312d 0%, #24483f 100%)',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                    <span
                      style={{
                        background: 'rgba(255,255,255,0.18)',
                        padding: '4px 10px',
                        borderRadius: '999px',
                        fontSize: '11px',
                        fontWeight: 700,
                      }}
                    >
                      {flat.status}
                    </span>
                    <span
                      style={{
                        background: '#caa66a',
                        color: '#18312d',
                        padding: '4px 10px',
                        borderRadius: '999px',
                        fontSize: '11px',
                        fontWeight: 700,
                      }}
                    >
                      {flat.bhk}
                    </span>
                  </div>

                  {!cover && (
                    <div style={{ display: 'flex', justifyContent: 'center', margin: '14px 0 4px' }}>
                      <a
                        href={getWhatsAppUrl(
                          `Hi MM Properties! Please share actual photos & floor plan for "${flat.title}" (${flat.bhk}, ${flat.priceDisplay}) in ${flat.locality || flat.areaName}.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track-whatsapp="true"
                        data-track-slug={flat.slug}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '7px',
                          padding: '7px 14px',
                          borderRadius: '999px',
                          background: 'rgba(255,255,255,0.14)',
                          border: '1px solid rgba(255,255,255,0.32)',
                          color: '#fff',
                          fontSize: '12px',
                          fontWeight: 600,
                          backdropFilter: 'blur(6px)',
                        }}
                      >
                        <FiCamera size={13} /> Request Photos <FaWhatsapp size={13} style={{ color: '#4ade80' }} />
                      </a>
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: cover ? '36px' : '12px' }}>
                    <div style={{ fontSize: '24px', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>
                      {flat.priceDisplay}
                    </div>
                    <span
                      style={{
                        background: 'rgba(200,100,64,0.92)',
                        padding: '5px 10px',
                        borderRadius: '6px',
                        fontSize: '12px',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                      }}
                    >
                      <FiMaximize2 size={12} /> {flat.carpetAreaSqft} sq.ft
                    </span>
                  </div>
                </div>

                <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
                  <h3 style={{ fontSize: '19px', color: 'var(--primary)', lineHeight: 1.3 }}>
                    <Link href={`/flats/${flat.slug}`}>{flat.title}</Link>
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <FiMapPin size={13} style={{ color: 'var(--secondary)', flexShrink: 0 }} />
                    {flat.locality || flat.areaName}
                  </p>
                  {flat.reraId && (
                    <div style={{ fontSize: '12px', color: 'var(--success)', display: 'inline-flex', alignItems: 'center', gap: '5px', fontWeight: 600 }}>
                      <FiCheckCircle size={12} /> {flat.reraId}
                    </div>
                  )}
                  <div style={{ marginTop: 'auto', paddingTop: '10px' }}>
                    <Link
                      href={`/flats/${flat.slug}`}
                      style={{ color: 'var(--secondary)', fontWeight: 700, fontSize: '14px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                    >
                      Inspect Flat &amp; Cost Sheet <FiArrowRight />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
