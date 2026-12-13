'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { FiMapPin, FiMaximize2, FiCheckCircle, FiSearch, FiArrowRight, FiHeart, FiCamera } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import SharePropertyBar from '@/app/components/SharePropertyBar';
import { getWhatsAppUrl } from '@/lib/site-config';
import styles from './flats.module.css';

function calcRatePerSqft(priceLakhs, carpetSqft) {
  if (!priceLakhs || !carpetSqft) return null;
  const rate = Math.round((priceLakhs * 100000) / carpetSqft);
  return `₹${rate.toLocaleString('en-IN')}/sq.ft`;
}

export default function FlatsCatalogClient({ initialFlats }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(() => searchParams.get('q') || '');
  const [areaFilter, setAreaFilter] = useState(() => searchParams.get('area') || 'All');
  const [bhkFilter, setBhkFilter] = useState(() => searchParams.get('bhk') || 'All');
  const [budgetFilter, setBudgetFilter] = useState(() => searchParams.get('budget') || 'All');
  const [statusFilter, setStatusFilter] = useState(() => searchParams.get('status') || 'All');
  const [sortBy, setSortBy] = useState(() => searchParams.get('sort') || 'newest');
  const [shortlistIds, setShortlistIds] = useState([]);
  const [showShortlistOnly, setShowShortlistOnly] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search.trim()) params.set('q', search.trim());
    if (areaFilter !== 'All') params.set('area', areaFilter);
    if (bhkFilter !== 'All') params.set('bhk', bhkFilter);
    if (budgetFilter !== 'All') params.set('budget', budgetFilter);
    if (statusFilter !== 'All') params.set('status', statusFilter);
    if (sortBy !== 'newest') params.set('sort', sortBy);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }, [search, areaFilter, bhkFilter, budgetFilter, statusFilter, sortBy, pathname, router]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('mm_shortlist') || '[]');
      if (Array.isArray(saved)) setShortlistIds(saved);
    } catch {
      // ignore
    }
  }, []);

  const toggleShortlist = (id) => {
    setShortlistIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem('mm_shortlist', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const areas = useMemo(() => {
    const set = new Set(initialFlats.map((f) => f.areaName).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [initialFlats]);

  const bhkOptions = ['All', '1 BHK', '2 BHK', '3 BHK', '4 BHK'];
  const budgetOptions = [
    { value: 'All', label: 'Any Budget' },
    { value: 'under-120', label: 'Under ₹1.20 Cr' },
    { value: '120-180', label: '₹1.20 Cr – ₹1.80 Cr' },
    { value: '180-plus', label: '₹1.80 Cr+' },
  ];
  const statusOptions = ['All', 'Ready to Move', 'Under Construction', 'Resale'];

  const filtered = useMemo(() => {
    const list = initialFlats.filter((flat) => {
      if (showShortlistOnly && !shortlistIds.includes(flat.id)) return false;
      if (areaFilter !== 'All' && flat.areaName !== areaFilter) return false;
      if (bhkFilter !== 'All' && flat.bhk !== bhkFilter) return false;
      if (statusFilter !== 'All' && flat.status !== statusFilter) return false;
      if (budgetFilter === 'under-120' && (flat.priceLakhs || 0) >= 120) return false;
      if (budgetFilter === '120-180' && ((flat.priceLakhs || 0) < 120 || (flat.priceLakhs || 0) > 180)) return false;
      if (budgetFilter === '180-plus' && (flat.priceLakhs || 0) <= 180) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        const hay = `${flat.title} ${flat.locality} ${flat.areaName} ${flat.bhk} ${flat.reraId}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => (a.priceLakhs || 0) - (b.priceLakhs || 0));
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => (b.priceLakhs || 0) - (a.priceLakhs || 0));
    }
    if (sortBy === 'carpet-desc') {
      return [...list].sort((a, b) => (b.carpetAreaSqft || 0) - (a.carpetAreaSqft || 0));
    }
    return list;
  }, [initialFlats, areaFilter, bhkFilter, budgetFilter, statusFilter, search, sortBy, showShortlistOnly, shortlistIds]);

  const shortlistedFlats = useMemo(
    () => initialFlats.filter((f) => shortlistIds.includes(f.id)),
    [initialFlats, shortlistIds]
  );

  const shortlistWhatsAppMsg =
    shortlistedFlats.length > 0
      ? `Hi MM Properties! Here is my shortlisted flats list:\n${shortlistedFlats
          .map((f, i) => `${i + 1}. ${f.title} (${f.priceDisplay}, ${f.carpetAreaSqft} sq.ft)`)
          .join('\n')}\nPlease share floor plans and site visit availability.`
      : '';

  return (
    <div>
      {/* Quick Micro-Market Chips */}
      <div className={styles.areaChips} role="group" aria-label="Filter by micro-market">
        {areas.map((area) => (
          <button
            key={area}
            type="button"
            onClick={() => setAreaFilter(area)}
            className={`${styles.areaChip} ${areaFilter === area ? styles.areaChipActive : ''}`}
          >
            {area === 'All' ? 'All Suburbs' : area}
          </button>
        ))}
      </div>

      {/* Filter & Sort Bar */}
      <div className={styles.filterBar}>
        <div>
          <label htmlFor="flat-search" className={styles.filterLabel}>
            Search Locality, Title or RERA ID
          </label>
          <div style={{ position: 'relative' }}>
            <FiSearch
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-light)',
              }}
            />
            <input
              id="flat-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="e.g., Dahisar East, I.C. Colony, P518..."
              className={styles.filterInput}
              style={{ paddingLeft: '36px' }}
            />
          </div>
        </div>

        <div>
          <label htmlFor="flat-bhk" className={styles.filterLabel}>
            Configuration
          </label>
          <select
            id="flat-bhk"
            value={bhkFilter}
            onChange={(e) => setBhkFilter(e.target.value)}
            className={styles.filterSelect}
          >
            {bhkOptions.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="flat-budget" className={styles.filterLabel}>
            Budget
          </label>
          <select
            id="flat-budget"
            value={budgetFilter}
            onChange={(e) => setBudgetFilter(e.target.value)}
            className={styles.filterSelect}
          >
            {budgetOptions.map((b) => (
              <option key={b.value} value={b.value}>{b.label}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="flat-status" className={styles.filterLabel}>
            Possession Status
          </label>
          <select
            id="flat-status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={styles.filterSelect}
          >
            {statusOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="flat-sort" className={styles.filterLabel}>
            Sort By
          </label>
          <select
            id="flat-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className={styles.filterSelect}
          >
            <option value="newest">Newest Listed</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="carpet-desc">Largest Carpet Area</option>
          </select>
        </div>
      </div>

      {/* Results & Shortlist Strip */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
        <p style={{ fontSize: '14px', color: 'var(--text-light)' }}>
          Showing <strong>{filtered.length}</strong> MahaRERA-screened {filtered.length === 1 ? 'listing' : 'listings'}
        </p>

        {shortlistedFlats.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setShowShortlistOnly((s) => !s)}
              className={styles.areaChip}
              style={showShortlistOnly ? { background: 'var(--secondary)', borderColor: 'var(--secondary)', color: '#fff' } : undefined}
            >
              <FiHeart style={{ display: 'inline', marginRight: '5px' }} />
              {showShortlistOnly ? `Showing Shortlist (${shortlistedFlats.length})` : `Shortlisted (${shortlistedFlats.length})`}
            </button>
            <a
              href={getWhatsAppUrl(shortlistWhatsAppMsg)}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 14px',
                borderRadius: '999px',
                background: '#25d366',
                color: '#fff',
                fontSize: '13px',
                fontWeight: 700,
              }}
            >
              <FaWhatsapp size={15} /> Send Shortlist on WhatsApp
            </a>
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="content-card" style={{ textAlign: 'center', padding: '52px 24px' }}>
          <h2 style={{ fontSize: '24px', color: 'var(--primary)', marginBottom: '8px' }}>
            No matching flats found
          </h2>
          <p style={{ color: 'var(--text-light)', marginBottom: '20px' }}>
            Try clearing your filters or speak with our Dahisar desk for verified off-market options.
          </p>
          <button
            type="button"
            className="btn-outline"
            onClick={() => {
              setSearch('');
              setAreaFilter('All');
              setBhkFilter('All');
              setBudgetFilter('All');
              setStatusFilter('All');
              setShowShortlistOnly(false);
              setSortBy('newest');
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className={styles.cardsGrid}>
          {filtered.map((flat) => {
            const cover = flat.imageUrl || flat.galleryImages?.[0] || '';
            const ratePerSqft = calcRatePerSqft(flat.priceLakhs, flat.carpetAreaSqft);
            const whatsappMsg = `Hi MM Properties! Please share floor plan & site visit details for "${flat.title}" (${flat.priceDisplay}).`;

            return (
              <article key={flat.id} className={styles.flatCard}>
                {/* Media Showcase */}
                <div className={styles.cardMedia}>
                  {cover && (
                    <>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={cover} alt={flat.title} className={styles.cardMediaImg} />
                      <div className={styles.cardMediaOverlay} />
                    </>
                  )}

                  <div className={styles.cardMediaTop}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <span
                        style={{
                          background: 'rgba(255,255,255,0.18)',
                          backdropFilter: 'blur(8px)',
                          padding: '4px 10px',
                          borderRadius: '999px',
                          fontSize: '11px',
                          fontWeight: 700,
                        }}
                      >
                        {flat.status}
                      </span>
                      {flat.featured && (
                        <span
                          style={{
                            background: '#caa66a',
                            color: '#18312d',
                            padding: '4px 10px',
                            borderRadius: '999px',
                            fontSize: '11px',
                            fontWeight: 700,
                            textTransform: 'uppercase',
                          }}
                        >
                          Featured
                        </span>
                      )}
                    </div>

                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                      <button
                        type="button"
                        onClick={() => toggleShortlist(flat.id)}
                        aria-label={shortlistIds.includes(flat.id) ? `Remove ${flat.title} from shortlist` : `Save ${flat.title} to shortlist`}
                        title={shortlistIds.includes(flat.id) ? 'Saved to shortlist' : 'Save to shortlist'}
                        style={{
                          width: '34px',
                          height: '34px',
                          borderRadius: '999px',
                          background: shortlistIds.includes(flat.id) ? '#c86440' : 'rgba(255, 255, 255, 0.92)',
                          color: shortlistIds.includes(flat.id) ? '#fff' : '#18312d',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 2px 10px rgba(0,0,0,0.16)',
                        }}
                      >
                        <FiHeart size={15} fill={shortlistIds.includes(flat.id) ? '#fff' : 'none'} />
                      </button>
                      <SharePropertyBar
                        variant="compact"
                        title={flat.title}
                        path={`/flats/${flat.slug}`}
                        summary={`${flat.bhk} in ${flat.locality || flat.areaName} (${flat.carpetAreaSqft} sq.ft) — ${flat.priceDisplay}`}
                      />
                    </div>
                  </div>

                  {!cover && (
                    <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'center', margin: '18px 0 4px' }}>
                      <a
                        href={getWhatsAppUrl(
                          `Hi MM Properties! Could you please share actual photos & floor plan for "${flat.title}" (${flat.bhk}, ${flat.carpetAreaSqft} sq.ft, ${flat.priceDisplay}) in ${flat.locality || flat.areaName}?`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-track-whatsapp="true"
                        data-track-slug={flat.slug}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '7px',
                          padding: '8px 14px',
                          borderRadius: '999px',
                          background: 'rgba(255, 255, 255, 0.14)',
                          border: '1px solid rgba(255, 255, 255, 0.34)',
                          color: '#fff',
                          fontSize: '12px',
                          fontWeight: 600,
                          backdropFilter: 'blur(6px)',
                        }}
                      >
                        <FiCamera size={13} /> Request Image <FaWhatsapp size={13} style={{ color: '#4ade80' }} />
                      </a>
                    </div>
                  )}

                  <div className={styles.cardMediaBottom} style={!cover ? { marginTop: '14px' } : undefined}>
                    <div>
                      <div style={{ fontSize: '12px', opacity: 0.9, fontWeight: 500 }}>
                        {flat.bhk} &bull; {flat.areaName}
                      </div>
                      <div style={{ fontSize: '26px', fontWeight: 700, fontFamily: 'var(--font-heading)', lineHeight: 1.15 }}>
                        {flat.priceDisplay}
                      </div>
                    </div>
                    <div
                      style={{
                        background: 'rgba(200, 100, 64, 0.94)',
                        padding: '6px 11px',
                        borderRadius: '8px',
                        fontSize: '12px',
                        fontWeight: 700,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      <FiMaximize2 size={12} /> {flat.carpetAreaSqft} sq.ft
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className={styles.cardBody}>
                  <div>
                    <h2 style={{ fontSize: '20px', color: 'var(--primary)', marginBottom: '6px', lineHeight: 1.25 }}>
                      <Link href={`/flats/${flat.slug}`}>{flat.title}</Link>
                    </h2>
                    <p style={{ fontSize: '13px', color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <FiMapPin size={14} style={{ color: 'var(--secondary)', flexShrink: 0 }} />
                      {flat.locality || flat.areaName}
                    </p>
                  </div>

                  <div className={styles.specStrip}>
                    <div>
                      <div className={styles.specCellLabel}>RERA Carpet</div>
                      <div className={styles.specCellValue}>{flat.carpetAreaSqft} sq.ft</div>
                    </div>
                    <div>
                      <div className={styles.specCellLabel}>Possession</div>
                      <div className={styles.specCellValue}>{flat.possession || 'Immediate'}</div>
                    </div>
                    <div>
                      <div className={styles.specCellLabel}>Eff. Rate</div>
                      <div className={styles.specCellValue}>{ratePerSqft || flat.bhk}</div>
                    </div>
                  </div>

                  {flat.description && (
                    <p style={{ fontSize: '14px', color: 'var(--text)', lineHeight: 1.6 }}>
                      {flat.description.length > 125 ? `${flat.description.slice(0, 125)}...` : flat.description}
                    </p>
                  )}

                  {flat.reraId && (
                    <div style={{ fontSize: '12px' }}>
                      <span
                        style={{
                          background: 'var(--success-light)',
                          color: 'var(--success)',
                          padding: '4px 10px',
                          borderRadius: '6px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          fontWeight: 600,
                        }}
                      >
                        <FiCheckCircle size={12} /> {flat.reraId}
                      </span>
                    </div>
                  )}

                  <div className={styles.cardActions}>
                    <Link
                      href={`/flats/${flat.slug}`}
                      className="btn-primary"
                      style={{ padding: '10px 18px', fontSize: '14px', flex: 1 }}
                    >
                      View Details <FiArrowRight />
                    </Link>
                    <a
                      href={getWhatsAppUrl(whatsappMsg)}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track-whatsapp="true"
                      data-track-slug={flat.slug}
                      aria-label={`WhatsApp enquiry for ${flat.title}`}
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '8px',
                        background: '#25d366',
                        color: '#fff',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <FaWhatsapp size={20} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
