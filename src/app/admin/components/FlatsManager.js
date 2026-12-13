'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FiPlus, FiEdit2, FiTrash2, FiExternalLink, FiStar, FiEye, FiEyeOff, FiCopy, FiCheck } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import ImageUploader from './ImageUploader';
import AiFlatAssistant from './AiFlatAssistant';
import styles from '../admin.module.css';

const AREA_OPTIONS = [
  { slug: 'dahisar', name: 'Dahisar' },
  { slug: 'borivali', name: 'Borivali' },
  { slug: 'kandivali', name: 'Kandivali' },
  { slug: 'malad', name: 'Malad' },
  { slug: 'goregaon', name: 'Goregaon' },
  { slug: 'mira-road', name: 'Mira Road' },
  { slug: 'bhayander', name: 'Bhayander' },
  { slug: 'andheri-west', name: 'Andheri West' },
];

const EMPTY_FORM = {
  title: '',
  bhk: '2 BHK',
  areaSlug: 'dahisar',
  locality: '',
  priceDisplay: '',
  priceLakhs: '',
  carpetAreaSqft: '',
  status: 'Ready to Move',
  possession: 'Immediate',
  reraId: '',
  floor: '',
  parking: '1 Covered Stilt',
  facing: 'East',
  imageUrl: '',
  galleryImages: [],
  amenitiesText: 'Lift, Covered Parking, 24x7 Security, Power Backup',
  highlightsText: '',
  description: '',
  featured: false,
  published: true,
};

export default function FlatsManager({ flats, onRefresh, notify, openTrigger = 0 }) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [aiHighlight, setAiHighlight] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  useEffect(() => {
    if (openTrigger > 0) {
      setEditingId(null);
      setForm(EMPTY_FORM);
      setShowForm(true);
      setFeedback('');
    }
  }, [openTrigger]);

  const copyShareUrl = async (flat) => {
    const url = `${window.location.origin}/flats/${flat.slug}`;
    await navigator.clipboard.writeText(url).catch(() => {});
    setCopiedId(flat.id);
    notify?.('Copied flat listing link to clipboard.');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleAiApply = (ext) => {
    if (!ext) return;
    setForm((prev) => ({
      ...prev,
      title: ext.title || prev.title,
      bhk: ext.bhk || prev.bhk,
      areaSlug: ext.areaSlug || prev.areaSlug,
      locality: ext.locality || prev.locality,
      priceDisplay: ext.priceDisplay || prev.priceDisplay,
      priceLakhs: ext.priceLakhs ? String(ext.priceLakhs) : prev.priceLakhs,
      carpetAreaSqft: ext.carpetAreaSqft ? String(ext.carpetAreaSqft) : prev.carpetAreaSqft,
      status: ext.status || prev.status,
      possession: ext.possession || prev.possession,
      reraId: ext.reraId || prev.reraId,
      floor: ext.floor || prev.floor,
      parking: ext.parking || prev.parking,
      facing: ext.facing || prev.facing,
      amenitiesText:
        Array.isArray(ext.amenities) && ext.amenities.length > 0
          ? ext.amenities.join(', ')
          : prev.amenitiesText,
      highlightsText:
        Array.isArray(ext.highlights) && ext.highlights.length > 0
          ? ext.highlights.join('\n')
          : prev.highlightsText,
      description: ext.description || prev.description,
      featured: typeof ext.featured === 'boolean' ? ext.featured : prev.featured,
    }));
    setAiHighlight(true);
    setTimeout(() => setAiHighlight(false), 3000);
  };

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
    setFeedback('');
  };

  const openEdit = (flat) => {
    setEditingId(flat.id);
    setForm({
      title: flat.title || '',
      bhk: flat.bhk || '2 BHK',
      areaSlug: flat.areaSlug || 'dahisar',
      locality: flat.locality || '',
      priceDisplay: flat.priceDisplay || '',
      priceLakhs: flat.priceLakhs || '',
      carpetAreaSqft: flat.carpetAreaSqft || '',
      status: flat.status || 'Ready to Move',
      possession: flat.possession || '',
      reraId: flat.reraId || '',
      floor: flat.floor || '',
      parking: flat.parking || '',
      facing: flat.facing || '',
      imageUrl: flat.imageUrl || '',
      galleryImages: Array.isArray(flat.galleryImages) && flat.galleryImages.length > 0
        ? flat.galleryImages
        : flat.imageUrl
        ? [flat.imageUrl]
        : [],
      amenitiesText: (flat.amenities || []).join(', '),
      highlightsText: (flat.highlights || []).join('\n'),
      description: flat.description || '',
      featured: Boolean(flat.featured),
      published: flat.published !== false,
    });
    setShowForm(true);
    setFeedback('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback('');

    const areaObj = AREA_OPTIONS.find((a) => a.slug === form.areaSlug) || AREA_OPTIONS[0];
    const payload = {
      title: form.title,
      bhk: form.bhk,
      areaSlug: areaObj.slug,
      areaName: areaObj.name,
      locality: form.locality,
      priceDisplay: form.priceDisplay,
      priceLakhs: Number(form.priceLakhs) || 0,
      carpetAreaSqft: Number(form.carpetAreaSqft) || 0,
      status: form.status,
      possession: form.possession,
      reraId: form.reraId,
      floor: form.floor,
      parking: form.parking,
      facing: form.facing,
      imageUrl: form.galleryImages[0] || form.imageUrl || '',
      galleryImages: form.galleryImages,
      amenities: form.amenitiesText.split(',').map((s) => s.trim()).filter(Boolean),
      highlights: form.highlightsText.split('\n').map((s) => s.trim()).filter(Boolean),
      description: form.description,
      featured: form.featured,
      published: form.published,
    };

    try {
      const url = editingId ? `/api/admin/flats/${editingId}` : '/api/admin/flats';
      const method = editingId ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data.error || 'Could not save flat.');
        notify?.(data.error || 'Could not save flat.', 'error');
      } else {
        setShowForm(false);
        setEditingId(null);
        setForm(EMPTY_FORM);
        notify?.(editingId ? 'Flat listing updated.' : 'New flat published!');
        await onRefresh();
      }
    } catch {
      setFeedback('Network error while saving flat.');
    } finally {
      setSaving(false);
    }
  };

  const toggleField = async (flat, field) => {
    await fetch(`/api/admin/flats/${flat.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ [field]: !flat[field] }),
    });
    notify?.(
      field === 'published'
        ? flat.published !== false
          ? 'Flat hidden from public catalog.'
          : 'Flat published live.'
        : flat.featured
        ? 'Removed from featured.'
        : 'Marked as featured!'
    );
    await onRefresh();
  };

  const handleDelete = async (flat) => {
    await fetch(`/api/admin/flats/${flat.id}`, { method: 'DELETE' });
    setConfirmDeleteId(null);
    notify?.(`Deleted "${flat.title}".`);
    await onRefresh();
  };

  const filtered = flats.filter((f) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return `${f.title} ${f.areaName} ${f.locality} ${f.bhk} ${f.reraId}`.toLowerCase().includes(q);
  });

  return (
    <div>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.pageTitle}>Flats & Inventory Manager</h1>
          <p className={styles.pageSub}>
            Post new flats, update pricing or MahaRERA details, and manage live visibility on /flats.
          </p>
        </div>
        <button
          type="button"
          className="btn-primary"
          onClick={showForm ? () => setShowForm(false) : openCreate}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
        >
          <FiPlus /> {showForm ? 'Close Form' : 'Post New Flat'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>{editingId ? 'Edit Flat Listing' : 'Post a New Flat'}</h2>
            {aiHighlight && (
              <span className={`${styles.badge} ${styles.badgeGreen}`}>
                AI Fields Populated — Review &amp; Publish
              </span>
            )}
          </div>

          <AiFlatAssistant onApply={handleAiApply} />

          <div className={styles.formGrid}>
            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label className={styles.label}>Listing Title *</label>
              <input
                className={`${styles.input} ${aiHighlight ? styles.aiFilledField : ''}`}
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g., 2 BHK Corner Flat Near Dahisar East Metro"
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Configuration *</label>
              <select className={styles.select} value={form.bhk} onChange={(e) => setForm({ ...form, bhk: e.target.value })}>
                <option>1 BHK</option>
                <option>2 BHK</option>
                <option>3 BHK</option>
                <option>4 BHK</option>
                <option>Studio</option>
                <option>Penthouse</option>
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Micro-Market (Area) *</label>
              <select className={styles.select} value={form.areaSlug} onChange={(e) => setForm({ ...form, areaSlug: e.target.value })}>
                {AREA_OPTIONS.map((a) => (
                  <option key={a.slug} value={a.slug}>{a.name}</option>
                ))}
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Locality / Landmark</label>
              <input
                className={styles.input}
                value={form.locality}
                onChange={(e) => setForm({ ...form, locality: e.target.value })}
                placeholder="e.g., Thakur Village, Kandivali East"
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Display Price *</label>
              <input
                className={styles.input}
                required
                value={form.priceDisplay}
                onChange={(e) => setForm({ ...form, priceDisplay: e.target.value })}
                placeholder="e.g., ₹1.45 Cr"
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Numeric Price (Lakhs)</label>
              <input
                className={styles.input}
                type="number"
                value={form.priceLakhs}
                onChange={(e) => setForm({ ...form, priceLakhs: e.target.value })}
                placeholder="e.g., 145"
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>RERA Carpet Area (sq.ft) *</label>
              <input
                className={styles.input}
                type="number"
                required
                value={form.carpetAreaSqft}
                onChange={(e) => setForm({ ...form, carpetAreaSqft: e.target.value })}
                placeholder="e.g., 685"
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Status</label>
              <select className={styles.select} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option>Ready to Move</option>
                <option>Under Construction</option>
                <option>Resale</option>
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Possession</label>
              <input
                className={styles.input}
                value={form.possession}
                onChange={(e) => setForm({ ...form, possession: e.target.value })}
                placeholder="e.g., Immediate or Dec 2027"
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>MahaRERA / OC Reference</label>
              <input
                className={styles.input}
                value={form.reraId}
                onChange={(e) => setForm({ ...form, reraId: e.target.value })}
                placeholder="e.g., P51800031492"
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Floor</label>
              <input
                className={styles.input}
                value={form.floor}
                onChange={(e) => setForm({ ...form, floor: e.target.value })}
                placeholder="e.g., 12th of 22 Floors"
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Parking</label>
              <input
                className={styles.input}
                value={form.parking}
                onChange={(e) => setForm({ ...form, parking: e.target.value })}
                placeholder="e.g., 1 Covered Stilt"
              />
            </div>

            <div className={styles.field}>
              <label className={styles.label}>Facing</label>
              <input
                className={styles.input}
                value={form.facing}
                onChange={(e) => setForm({ ...form, facing: e.target.value })}
                placeholder="e.g., East / North-East"
              />
            </div>

            <div className={`${styles.field} ${styles.fieldFull}`}>
              <ImageUploader
                label="Flat Photos & Gallery (Upload or Drop)"
                images={form.galleryImages}
                multiple={true}
                onChange={(imgs) => setForm({ ...form, galleryImages: imgs, imageUrl: imgs[0] || '' })}
              />
            </div>

            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label className={styles.label}>Or Paste Cover Image URL (optional)</label>
              <input
                className={styles.input}
                value={form.imageUrl}
                onChange={(e) => {
                  const val = e.target.value;
                  const nextGallery = val ? [val, ...form.galleryImages.slice(1)] : form.galleryImages.slice(1);
                  setForm({ ...form, imageUrl: val, galleryImages: nextGallery });
                }}
                placeholder="https://... (optional if you uploaded photos above)"
              />
            </div>

            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label className={styles.label}>Amenities (comma-separated)</label>
              <input
                className={styles.input}
                value={form.amenitiesText}
                onChange={(e) => setForm({ ...form, amenitiesText: e.target.value })}
              />
            </div>

            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label className={styles.label}>Verification Highlights (one per line)</label>
              <textarea
                className={styles.textarea}
                value={form.highlightsText}
                onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
                placeholder="OC received — 0% GST applicable&#10;5-min walk to Metro Line 7"
              />
            </div>

            <div className={`${styles.field} ${styles.fieldFull}`}>
              <label className={styles.label}>Description</label>
              <textarea
                className={styles.textarea}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Describe layout, connectivity, and buyer suitability..."
              />
            </div>

            <div className={styles.field} style={{ flexDirection: 'row', alignItems: 'center', gap: '18px' }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 600 }}>
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(e) => setForm({ ...form, published: e.target.checked })}
                />
                Published Live
              </label>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 600 }}>
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                />
                Featured
              </label>
            </div>
          </div>

          {feedback && <p style={{ color: '#b42318', fontSize: '13px', marginTop: '12px' }}>{feedback}</p>}

          <div style={{ display: 'flex', gap: '10px', marginTop: '18px' }}>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? 'Saving...' : editingId ? 'Update Flat' : 'Publish Flat'}
            </button>
            <button type="button" className="btn-outline" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Inventory Table */}
      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2 className={styles.panelTitle}>All Flat Listings ({filtered.length})</h2>
          <input
            className={styles.input}
            style={{ maxWidth: '280px' }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search flats..."
          />
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Flat</th>
                <th>Area & Config</th>
                <th>Price / Carpet</th>
                <th>Status</th>
                <th>Analytics</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((flat) => (
                <tr key={flat.id}>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--primary)' }}>{flat.title}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>{flat.reraId || 'No RERA ID'}</div>
                  </td>
                  <td>
                    <div>{flat.bhk} &bull; {flat.areaName}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>{flat.locality}</div>
                  </td>
                  <td>
                    <strong>{flat.priceDisplay}</strong>
                    <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>{flat.carpetAreaSqft} sq.ft</div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      <span className={`${styles.badge} ${flat.published !== false ? styles.badgeGreen : styles.badgeMuted}`}>
                        {flat.published !== false ? 'Live' : 'Draft'}
                      </span>
                      {flat.featured && <span className={`${styles.badge} ${styles.badgeGold}`}>Featured</span>}
                    </div>
                  </td>
                  <td>
                    <div style={{ fontSize: '13px' }}>
                      <strong>{flat.views || 0}</strong> views &bull; <strong>{flat.inquiries || 0}</strong> inquiries
                    </div>
                  </td>
                  <td>
                    <div className={styles.actionRow}>
                      <Link href={`/flats/${flat.slug}`} target="_blank" className={styles.iconBtn} title="View live">
                        <FiExternalLink /> View
                      </Link>
                      <button type="button" className={styles.iconBtn} onClick={() => copyShareUrl(flat)} title="Copy shareable listing link">
                        {copiedId === flat.id ? <FiCheck style={{ color: 'var(--success)' }} /> : <FiCopy />}
                        {copiedId === flat.id ? 'Copied' : 'Copy Link'}
                      </button>
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(`${flat.title} (${flat.bhk}, ${flat.carpetAreaSqft} sq.ft) — ${flat.priceDisplay}\nhttps://www.mmproperty.in/flats/${flat.slug}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.iconBtn}
                        style={{ color: '#15803d', borderColor: '#bbf7d0', background: '#f0fdf4' }}
                        title="Share listing on WhatsApp"
                      >
                        <FaWhatsapp /> Share
                      </a>
                      <button type="button" className={styles.iconBtn} onClick={() => openEdit(flat)}>
                        <FiEdit2 /> Edit
                      </button>
                      <button type="button" className={styles.iconBtn} onClick={() => toggleField(flat, 'published')}>
                        {flat.published !== false ? <FiEyeOff /> : <FiEye />}
                        {flat.published !== false ? 'Hide' : 'Publish'}
                      </button>
                      <button type="button" className={styles.iconBtn} onClick={() => toggleField(flat, 'featured')}>
                        <FiStar /> {flat.featured ? 'Unfeature' : 'Feature'}
                      </button>
                      {confirmDeleteId === flat.id ? (
                        <>
                          <button type="button" className={`${styles.iconBtn} ${styles.iconBtnDanger}`} onClick={() => handleDelete(flat)}>
                            Confirm Delete
                          </button>
                          <button type="button" className={styles.iconBtn} onClick={() => setConfirmDeleteId(null)}>
                            Cancel
                          </button>
                        </>
                      ) : (
                        <button type="button" className={`${styles.iconBtn} ${styles.iconBtnDanger}`} onClick={() => setConfirmDeleteId(flat.id)} title="Delete flat">
                          <FiTrash2 />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
