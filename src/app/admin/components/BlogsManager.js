'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FiPlus, FiEdit2, FiTrash2, FiExternalLink, FiEye, FiEyeOff, FiImage, FiTrendingUp } from 'react-icons/fi';
import ImageUploader from './ImageUploader';
import AiBlogAssistant from './AiBlogAssistant';
import styles from '../admin.module.css';

const CATEGORIES = [
  'Market Insights',
  'Legal & Compliance',
  'Costs & Finance',
  'Locality Guide',
  'Buyer Checklist',
  'Redevelopment',
];

const EMPTY_BLOG = {
  title: '',
  shortTitle: '',
  category: 'Market Insights',
  readTime: '5 min read',
  quickAnswer: '',
  metaDescription: '',
  keywordsText: '',
  coverImage: '',
  faqs: [],
  relatedAreas: ['dahisar', 'borivali'],
  relatedServices: ['guided-home-buying', 'legal-verification'],
  body: `## Key Takeaways for Mumbai Homebuyers\n\nWrite your main analysis here.\n\n- First actionable point\n- Second actionable point\n\n## What to Check Before Booking\n\nAdd legal, RERA, or pricing verification steps.`,
  published: true,
};

function renderPreviewBlocks(bodyText = '') {
  const lines = String(bodyText || '').split(/\r?\n/);
  const out = [];
  let bullets = [];

  const flushBullets = (keyPrefix) => {
    if (bullets.length > 0) {
      out.push(
        <ul key={`${keyPrefix}-ul`} className="checklist" style={{ marginBottom: '12px' }}>
          {bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      );
      bullets = [];
    }
  };

  lines.forEach((raw, idx) => {
    const line = raw.trim();
    if (!line) {
      flushBullets(idx);
      return;
    }
    if (line.startsWith('## ')) {
      flushBullets(idx);
      out.push(
        <h3 key={idx} style={{ fontSize: '20px', color: 'var(--primary)', margin: '16px 0 8px' }}>
          {line.replace(/^##\s+/, '')}
        </h3>
      );
    } else if (line.startsWith('### ')) {
      flushBullets(idx);
      out.push(
        <h4 key={idx} style={{ fontSize: '16px', color: 'var(--primary-light)', margin: '12px 0 6px' }}>
          {line.replace(/^###\s+/, '')}
        </h4>
      );
    } else if (/^([-*]|\d+\.)\s+/.test(line)) {
      bullets.push(line.replace(/^([-*]|\d+\.)\s+/, '').replace(/^\[[ xX]?\]\s*/, ''));
    } else {
      flushBullets(idx);
      out.push(
        <p key={idx} style={{ fontSize: '14px', lineHeight: 1.7, marginBottom: '10px' }}>
          {line.replace(/\*\*/g, '')}
        </p>
      );
    }
  });
  flushBullets('end');
  return out;
}

export default function BlogsManager({ blogs, onRefresh, notify, openTrigger = 0 }) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_BLOG);
  const [preview, setPreview] = useState(false);
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState(false);
  const [autoPublishing, setAutoPublishing] = useState(false);
  const [autoMsg, setAutoMsg] = useState('');
  const [feedback, setFeedback] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  useEffect(() => {
    if (openTrigger > 0) {
      setEditingId(null);
      setForm(EMPTY_BLOG);
      setPreview(false);
      setShowForm(true);
      setFeedback('');
    }
  }, [openTrigger]);

  const handleAutoPublishTrending = async () => {
    setAutoPublishing(true);
    setAutoMsg('');
    try {
      const res = await fetch('/api/admin/blogs/auto-publish', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        setAutoMsg(`Error: ${data.error || 'Could not auto-publish.'}`);
      } else {
        setAutoMsg(`Published "${data.blog?.title}" for trending keyword "${data.selectedKeyword}".`);
        await onRefresh();
      }
    } catch {
      setAutoMsg('Network error while running auto-blog generator.');
    } finally {
      setAutoPublishing(false);
    }
  };

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_BLOG);
    setPreview(false);
    setShowForm(true);
    setFeedback('');
  };

  const openEdit = (blog) => {
    setEditingId(blog.id);
    setForm({
      title: blog.title || '',
      shortTitle: blog.shortTitle || '',
      category: blog.category || 'Market Insights',
      readTime: blog.readTime || '5 min read',
      quickAnswer: blog.quickAnswer || '',
      metaDescription: blog.metaDescription || '',
      keywordsText: (blog.keywords || []).join(', '),
      coverImage: blog.coverImage || '',
      faqs: Array.isArray(blog.faqs) ? blog.faqs : [],
      relatedAreas: Array.isArray(blog.relatedAreas) ? blog.relatedAreas : ['dahisar', 'borivali'],
      relatedServices: Array.isArray(blog.relatedServices)
        ? blog.relatedServices
        : ['guided-home-buying', 'legal-verification'],
      body: blog.body || '',
      published: blog.published !== false,
    });
    setPreview(false);
    setShowForm(true);
    setFeedback('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback('');

    const payload = {
      title: form.title,
      shortTitle: form.shortTitle || form.title.slice(0, 48),
      category: form.category,
      readTime: form.readTime,
      quickAnswer: form.quickAnswer,
      metaTitle: form.title.slice(0, 65),
      metaDescription: form.metaDescription || form.quickAnswer || form.title,
      keywords: form.keywordsText.split(',').map((s) => s.trim()).filter(Boolean),
      coverImage: form.coverImage,
      faqs: form.faqs,
      relatedAreas: form.relatedAreas,
      relatedServices: form.relatedServices,
      body: form.body,
      published: form.published,
    };

    try {
      const url = editingId ? `/api/admin/blogs/${editingId}` : '/api/admin/blogs';
      const method = editingId ? 'PATCH' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback(data.error || 'Could not save blog post.');
        notify?.(data.error || 'Could not save blog post.', 'error');
      } else {
        setShowForm(false);
        setEditingId(null);
        setForm(EMPTY_BLOG);
        notify?.(editingId ? 'Blog post updated.' : 'Blog post published!');
        await onRefresh();
      }
    } catch {
      setFeedback('Network error while saving blog.');
    } finally {
      setSaving(false);
    }
  };

  const togglePublished = async (blog) => {
    await fetch(`/api/admin/blogs/${blog.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ published: !(blog.published !== false) }),
    });
    notify?.(blog.published !== false ? 'Blog moved to drafts.' : 'Blog published live.');
    await onRefresh();
  };

  const handleDelete = async (blog) => {
    await fetch(`/api/admin/blogs/${blog.id}`, { method: 'DELETE' });
    setConfirmDeleteId(null);
    notify?.(`Deleted "${blog.title}".`);
    await onRefresh();
  };

  const filtered = blogs.filter((b) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return `${b.title} ${b.category}`.toLowerCase().includes(q);
  });

  return (
    <div>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.pageTitle}>Blogs & Buyer Guides</h1>
          <p className={styles.pageSub}>
            Publish SEO-ready articles or let the scheduled CRON (Mon &amp; Thu, 9:00 AM IST) research &amp; auto-publish trending Mumbai real estate topics.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn-outline"
            disabled={autoPublishing}
            onClick={handleAutoPublishTrending}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
          >
            <FiTrendingUp /> {autoPublishing ? 'Researching Trends & Publishing...' : 'Auto-Publish Trending Blog'}
          </button>
          <button
            type="button"
            className="btn-primary"
            onClick={showForm ? () => setShowForm(false) : openCreate}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
          >
            <FiPlus /> {showForm ? 'Close Editor' : 'Write New Blog'}
          </button>
        </div>
      </div>

      {autoMsg && (
        <div
          className={styles.panel}
          style={{
            padding: '12px 16px',
            marginBottom: '16px',
            background: autoMsg.startsWith('Error') ? '#fef3f2' : 'var(--success-light)',
            color: autoMsg.startsWith('Error') ? '#b42318' : 'var(--success)',
            fontWeight: 600,
            fontSize: '14px',
          }}
        >
          {autoMsg}
        </div>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className={styles.panel}>
          <div className={styles.panelHeader}>
            <h2 className={styles.panelTitle}>{editingId ? 'Edit Blog Post' : 'Write a New Blog Post'}</h2>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {form.title && (
                <button
                  type="button"
                  className={styles.iconBtn}
                  onClick={() =>
                    setForm((prev) => ({
                      ...prev,
                      coverImage: `/api/og/blog?title=${encodeURIComponent(prev.title)}&category=${encodeURIComponent(prev.category)}&readTime=${encodeURIComponent(prev.readTime)}`,
                    }))
                  }
                >
                  <FiImage /> Generate Branded Cover
                </button>
              )}
              <button type="button" className={styles.iconBtn} onClick={() => setPreview(!preview)}>
                {preview ? 'Back to Editor' : 'Preview Article'}
              </button>
            </div>
          </div>

          <AiBlogAssistant
            onApply={(gen) =>
              setForm((prev) => ({
                ...prev,
                title: gen.title || prev.title,
                shortTitle: gen.shortTitle || prev.shortTitle,
                category: gen.category || prev.category,
                readTime: gen.readTime || prev.readTime,
                quickAnswer: gen.quickAnswer || prev.quickAnswer,
                metaDescription: gen.metaDescription || prev.metaDescription,
                keywordsText: Array.isArray(gen.keywords) ? gen.keywords.join(', ') : prev.keywordsText,
                coverImage: gen.coverImage || prev.coverImage,
                faqs: Array.isArray(gen.faqs) ? gen.faqs : prev.faqs,
                relatedAreas: Array.isArray(gen.relatedAreas) ? gen.relatedAreas : prev.relatedAreas,
                relatedServices: Array.isArray(gen.relatedServices) ? gen.relatedServices : prev.relatedServices,
                body: gen.body || prev.body,
              }))
            }
          />

          {preview ? (
            <div style={{ padding: '16px', background: 'var(--bg)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
              {form.coverImage && (
                <div style={{ borderRadius: '10px', overflow: 'hidden', marginBottom: '16px', maxHeight: '280px' }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={form.coverImage} alt={form.title} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                </div>
              )}
              <span className={`${styles.badge} ${styles.badgeGold}`} style={{ marginBottom: '10px' }}>
                {form.category} &bull; {form.readTime}
              </span>
              <h2 style={{ fontSize: '26px', color: 'var(--primary)', marginBottom: '12px' }}>
                {form.title || 'Untitled Blog Post'}
              </h2>
              {form.quickAnswer && (
                <div className="quick-answer" style={{ marginBottom: '18px' }}>
                  <span className="quick-answer-label">Quick Answer</span>
                  <p>{form.quickAnswer}</p>
                </div>
              )}
              <div style={{ display: 'grid', gap: '4px' }}>
                {renderPreviewBlocks(form.body)}
              </div>
            </div>
          ) : (
            <div className={styles.formGrid}>
              <div className={`${styles.field} ${styles.fieldFull}`}>
                <label className={styles.label}>Blog Title *</label>
                <input
                  className={styles.input}
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g., Borivali West vs Kandivali West: Where Should Families Buy in 2026?"
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Category</label>
                <select className={styles.select} value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Read Time</label>
                <input
                  className={styles.input}
                  value={form.readTime}
                  onChange={(e) => setForm({ ...form, readTime: e.target.value })}
                  placeholder="e.g., 5 min read"
                />
              </div>

              <div className={styles.field}>
                <label className={styles.label}>Keywords (comma-separated)</label>
                <input
                  className={styles.input}
                  value={form.keywordsText}
                  onChange={(e) => setForm({ ...form, keywordsText: e.target.value })}
                  placeholder="Borivali flats, Kandivali real estate"
                />
              </div>

              <div className={`${styles.field} ${styles.fieldFull}`}>
                <label className={styles.label}>Quick Answer (Highlighted Summary Box)</label>
                <textarea
                  className={styles.textarea}
                  style={{ minHeight: '72px' }}
                  value={form.quickAnswer}
                  onChange={(e) => setForm({ ...form, quickAnswer: e.target.value })}
                  placeholder="2–3 sentence direct summary shown at the top of the article..."
                />
              </div>

              <div className={`${styles.field} ${styles.fieldFull}`}>
                <label className={styles.label}>SEO Meta Description</label>
                <input
                  className={styles.input}
                  value={form.metaDescription}
                  onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
                  placeholder="140–160 char description for Google search results"
                />
              </div>

              <div className={`${styles.field} ${styles.fieldFull}`}>
                <ImageUploader
                  label="Blog Cover Image (optional)"
                  images={form.coverImage ? [form.coverImage] : []}
                  multiple={false}
                  onChange={(imgs) => setForm({ ...form, coverImage: imgs[0] || '' })}
                />
              </div>

              <div className={`${styles.field} ${styles.fieldFull}`}>
                <label className={styles.label}>Article Body * (Use ## for Headings and - for Bullet Lists)</label>
                <textarea
                  className={styles.textarea}
                  required
                  style={{ minHeight: '240px', fontFamily: 'monospace', fontSize: '13px' }}
                  value={form.body}
                  onChange={(e) => setForm({ ...form, body: e.target.value })}
                />
              </div>

              <div className={styles.field} style={{ flexDirection: 'row', alignItems: 'center', gap: '10px' }}>
                <label style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={(e) => setForm({ ...form, published: e.target.checked })}
                  />
                  Publish immediately to /guides
                </label>
              </div>
            </div>
          )}

          {feedback && <p style={{ color: '#b42318', fontSize: '13px', marginTop: '12px' }}>{feedback}</p>}

          <div style={{ display: 'flex', gap: '10px', marginTop: '18px' }}>
            <button type="submit" disabled={saving} className="btn-primary">
              {saving ? 'Saving...' : editingId ? 'Update Blog' : 'Publish Blog'}
            </button>
            <button type="button" className="btn-outline" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Blogs List */}
      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2 className={styles.panelTitle}>Published & Draft Blog Posts ({filtered.length})</h2>
          <input
            className={styles.input}
            style={{ maxWidth: '280px' }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search blogs..."
          />
        </div>

        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Title</th>
                <th>Category</th>
                <th>Status</th>
                <th>Views</th>
                <th>Updated</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ color: 'var(--text-light)' }}>No blog posts found.</td>
                </tr>
              ) : (
                filtered.map((blog) => (
                  <tr key={blog.id}>
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--primary)' }}>{blog.title}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-light)' }}>/guides/{blog.slug}</div>
                    </td>
                    <td>{blog.category}</td>
                    <td>
                      <span className={`${styles.badge} ${blog.published !== false ? styles.badgeGreen : styles.badgeMuted}`}>
                        {blog.published !== false ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td><strong>{blog.views || 0}</strong></td>
                    <td style={{ fontSize: '13px', color: 'var(--text-light)' }}>{blog.dateModified || blog.datePublished}</td>
                    <td>
                      <div className={styles.actionRow}>
                        <Link href={`/guides/${blog.slug}`} target="_blank" className={styles.iconBtn}>
                          <FiExternalLink /> View
                        </Link>
                        <button type="button" className={styles.iconBtn} onClick={() => openEdit(blog)}>
                          <FiEdit2 /> Edit
                        </button>
                        <button type="button" className={styles.iconBtn} onClick={() => togglePublished(blog)}>
                          {blog.published !== false ? <FiEyeOff /> : <FiEye />}
                          {blog.published !== false ? 'Unpublish' : 'Publish'}
                        </button>
                        {confirmDeleteId === blog.id ? (
                          <>
                            <button type="button" className={`${styles.iconBtn} ${styles.iconBtnDanger}`} onClick={() => handleDelete(blog)}>
                              Confirm Delete
                            </button>
                            <button type="button" className={styles.iconBtn} onClick={() => setConfirmDeleteId(null)}>
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button type="button" className={`${styles.iconBtn} ${styles.iconBtnDanger}`} onClick={() => setConfirmDeleteId(blog.id)} title="Delete blog">
                            <FiTrash2 />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
