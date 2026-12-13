'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { FiSearch } from 'react-icons/fi';

export default function GuidesCatalogClient({ guides }) {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const categories = useMemo(() => {
    const set = new Set(guides.map((g) => g.category).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [guides]);

  const filtered = useMemo(() => {
    return guides.filter((g) => {
      if (category !== 'All' && g.category !== category) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const hay = `${g.title} ${g.metaDescription} ${g.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [guides, category, query]);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '14px', flexWrap: 'wrap', marginBottom: '24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }} role="group" aria-label="Filter guides by category">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              style={{
                padding: '8px 14px',
                borderRadius: '999px',
                fontSize: '13px',
                fontWeight: 600,
                border: category === cat ? '1px solid var(--primary)' : '1px solid var(--border)',
                background: category === cat ? 'var(--primary)' : 'var(--bg-card)',
                color: category === cat ? '#fff' : 'var(--text)',
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative', minWidth: '240px', flex: '0 1 300px' }}>
          <FiSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-light)' }} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guides..."
            aria-label="Search guides"
            style={{
              width: '100%',
              padding: '9px 12px 9px 36px',
              borderRadius: '999px',
              border: '1px solid var(--border)',
              background: 'var(--bg-card)',
              fontSize: '14px',
            }}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="content-card" style={{ textAlign: 'center', padding: '40px 24px' }}>
          <h2 style={{ fontSize: '20px', color: 'var(--primary)', marginBottom: '8px' }}>No matching guides found</h2>
          <button
            type="button"
            className="btn-outline"
            onClick={() => {
              setCategory('All');
              setQuery('');
            }}
          >
            Show All Guides
          </button>
        </div>
      ) : (
        <div className="content-grid-2">
          {filtered.map((guide) => (
            <article key={guide.slug} className="content-card" style={{ overflow: 'hidden' }}>
              {guide.coverImage && (
                <Link href={`/guides/${guide.slug}`} style={{ display: 'block', margin: '-24px -24px 8px -24px', aspectRatio: '16 / 9', overflow: 'hidden', background: 'var(--bg-off)' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={guide.coverImage}
                    alt={guide.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </Link>
              )}
              <span className="section-badge" style={{ padding: 0, marginBottom: 0 }}>
                {guide.category} &bull; {guide.readTime}
              </span>
              <h2>{guide.title}</h2>
              <p>{guide.metaDescription}</p>
              <div style={{ marginTop: 'auto', paddingTop: '10px' }}>
                <Link href={`/guides/${guide.slug}`} className="btn-outline">
                  Read Guide &rarr;
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
