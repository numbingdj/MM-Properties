'use client';

import { useState } from 'react';
import { FiZap, FiCheckCircle } from 'react-icons/fi';
import styles from '../admin.module.css';

const SAMPLE_TITLES = [
  'Borivali West vs Kandivali West: Where Should Families Buy in 2026?',
  '7 Hidden Costs Homebuyers Forget After Paying Booking Token in Mumbai',
  'How to Check OC, CC & MahaRERA Before Buying a Redevelopment Flat',
];

export default function AiBlogAssistant({ onApply }) {
  const [titleInput, setTitleInput] = useState('');
  const [notesInput, setNotesInput] = useState('');
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');
  const [doneMsg, setDoneMsg] = useState('');

  const handleGenerate = async () => {
    const cleanTitle = titleInput.trim();
    if (cleanTitle.length < 5) {
      setError('Enter a blog title (at least 5 characters) and AI will write the entire article + cover image.');
      return;
    }

    setGenerating(true);
    setError('');
    setDoneMsg('');
    try {
      const res = await fetch('/api/admin/blogs/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: cleanTitle, notes: notesInput.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not generate blog.');
      }

      onApply(data.generated);
      setDoneMsg(`Generated full article, ${data.generated.faqs?.length || 0} FAQs, SEO metadata & branded cover image.`);
    } catch (err) {
      setError(err?.message || 'AI blog generation failed.');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className={styles.aiCard}>
      <div className={styles.aiHeader}>
        <div className={styles.aiTitleRow}>
          <div className={styles.aiIconBadge}>
            <FiZap size={18} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <strong style={{ fontSize: '16px', fontFamily: 'var(--font-heading)' }}>
                AI Full Blog &amp; Cover Generator
              </strong>
              <span
                style={{
                  fontSize: '10px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  padding: '2px 8px',
                  borderRadius: '999px',
                  background: 'rgba(202, 166, 106, 0.2)',
                  color: '#f4ede1',
                }}
              >
                Groq GPT-OSS-120B + Auto Cover
              </span>
            </div>
            <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.78)', marginTop: '2px' }}>
              Enter just a title — AI writes the full Mumbai guide, comparison table, FAQs, SEO tags &amp; 1200×630 cover image.
            </div>
          </div>
        </div>
      </div>

      <div className={styles.aiWorkspace} style={{ display: 'grid', gap: '10px' }}>
        <input
          type="text"
          value={titleInput}
          onChange={(e) => setTitleInput(e.target.value)}
          disabled={generating}
          placeholder="Enter blog title (e.g., 'Dahisar vs Mira Road: Which Is Better for First-Time Homebuyers in 2026?')"
          style={{
            width: '100%',
            padding: '11px 14px',
            borderRadius: '10px',
            background: 'rgba(255,255,255,0.96)',
            color: 'var(--text)',
            fontSize: '14px',
            fontWeight: 600,
          }}
        />

        <input
          type="text"
          value={notesInput}
          onChange={(e) => setNotesInput(e.target.value)}
          disabled={generating}
          placeholder="Optional angle or keywords (e.g., 'focus on Metro Line 7 connectivity, 2 BHK budgets & stamp duty')"
          style={{
            width: '100%',
            padding: '9px 14px',
            borderRadius: '10px',
            background: 'rgba(255,255,255,0.12)',
            color: '#fff',
            fontSize: '13px',
            border: '1px solid rgba(255,255,255,0.2)',
          }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)' }}>Try:</span>
            {SAMPLE_TITLES.map((sample, i) => (
              <button
                key={sample}
                type="button"
                disabled={generating}
                onClick={() => setTitleInput(sample)}
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  color: '#f4ede1',
                  fontSize: '11px',
                  padding: '4px 9px',
                  borderRadius: '999px',
                }}
              >
                Idea {i + 1}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={styles.aiRecordBtn}
            disabled={generating || !titleInput.trim()}
            onClick={handleGenerate}
          >
            <FiZap size={15} /> {generating ? 'Writing Full Blog & Cover...' : 'Generate Complete Blog'}
          </button>
        </div>

        {error && (
          <div
            style={{
              padding: '10px 12px',
              borderRadius: '8px',
              background: 'rgba(180, 35, 24, 0.28)',
              border: '1px solid rgba(254, 205, 202, 0.45)',
              color: '#ffe4e6',
              fontSize: '13px',
            }}
          >
            {error}
          </div>
        )}

        {doneMsg && (
          <div
            style={{
              padding: '10px 12px',
              borderRadius: '8px',
              background: 'rgba(57, 114, 91, 0.45)',
              color: '#ecfdf5',
              fontSize: '13px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <FiCheckCircle size={15} /> {doneMsg}
          </div>
        )}
      </div>
    </div>
  );
}
