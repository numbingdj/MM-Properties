'use client';

import { useEffect, useState } from 'react';
import { FaWhatsapp, FaLinkedinIn } from 'react-icons/fa';
import { FiShare2, FiCopy, FiCheck, FiMail } from 'react-icons/fi';
import { FaXTwitter } from 'react-icons/fa6';

export default function SharePropertyBar({
  title,
  path,
  summary = '',
  variant = 'bar', // 'bar' | 'compact' | 'dark'
}) {
  const [copied, setCopied] = useState(false);
  const [canNativeShare, setCanNativeShare] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setCanNativeShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
  }, []);

  const getShareUrl = () => {
    if (typeof window !== 'undefined') {
      return path ? `${window.location.origin}${path}` : window.location.href;
    }
    return `https://www.mmproperty.in${path || ''}`;
  };

  const shareText = summary ? `${title} — ${summary}` : title;

  const handleCopy = async (e) => {
    e?.stopPropagation?.();
    try {
      await navigator.clipboard.writeText(getShareUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  const handleNativeShare = async (e) => {
    e?.stopPropagation?.();
    const url = getShareUrl();
    if (canNativeShare) {
      try {
        await navigator.share({ title, text: shareText, url });
        return;
      } catch {
        // User cancelled or unsupported
      }
    }
    setMenuOpen((prev) => !prev);
  };

  const urlEncoded = encodeURIComponent(getShareUrl());
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${getShareUrl()}`)}`;
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${urlEncoded}`;
  const linkedInHref = `https://www.linkedin.com/sharing/share-offsite/?url=${urlEncoded}`;
  const mailHref = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(`${shareText}\n\nView details: ${getShareUrl()}`)}`;

  if (variant === 'compact') {
    return (
      <div style={{ position: 'relative' }}>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (canNativeShare) {
              handleNativeShare(e);
            } else {
              setMenuOpen((p) => !p);
            }
          }}
          aria-label={`Share ${title}`}
          title="Share property"
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '999px',
            background: 'rgba(255, 255, 255, 0.92)',
            color: '#18312d',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 10px rgba(0,0,0,0.16)',
            backdropFilter: 'blur(6px)',
          }}
        >
          <FiShare2 size={15} />
        </button>

        {menuOpen && (
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'absolute',
              right: 0,
              top: '40px',
              zIndex: 30,
              minWidth: '170px',
              background: '#fff',
              borderRadius: '10px',
              border: '1px solid var(--border)',
              boxShadow: 'var(--shadow-lg)',
              padding: '6px',
              display: 'grid',
              gap: '4px',
            }}
          >
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 10px',
                borderRadius: '7px',
                fontSize: '13px',
                fontWeight: 600,
                color: '#15803d',
              }}
            >
              <FaWhatsapp size={15} /> Share on WhatsApp
            </a>
            <button
              type="button"
              onClick={handleCopy}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 10px',
                borderRadius: '7px',
                fontSize: '13px',
                fontWeight: 600,
                color: 'var(--primary)',
                background: 'transparent',
                textAlign: 'left',
              }}
            >
              {copied ? <FiCheck size={15} style={{ color: 'var(--success)' }} /> : <FiCopy size={15} />}
              {copied ? 'Link Copied!' : 'Copy Listing Link'}
            </button>
          </div>
        )}
      </div>
    );
  }

  const isDark = variant === 'dark';
  const btnStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '7px',
    padding: '8px 13px',
    borderRadius: '8px',
    fontSize: '13px',
    fontWeight: 600,
    border: isDark ? '1px solid rgba(255,255,255,0.22)' : '1px solid var(--border)',
    background: isDark ? 'rgba(255,255,255,0.08)' : '#fff',
    color: isDark ? '#fff' : 'var(--primary)',
    transition: 'var(--transition-fast)',
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
      <span
        style={{
          fontSize: '12px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: isDark ? 'rgba(255,255,255,0.75)' : 'var(--text-light)',
          marginRight: '4px',
        }}
      >
        Share:
      </span>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        data-track-share="true"
        style={{
          ...btnStyle,
          background: '#25d366',
          borderColor: '#25d366',
          color: '#fff',
        }}
      >
        <FaWhatsapp size={15} /> WhatsApp
      </a>

      <button type="button" data-track-share="true" onClick={handleCopy} style={btnStyle}>
        {copied ? <FiCheck size={14} style={{ color: isDark ? '#a7f3d0' : 'var(--success)' }} /> : <FiCopy size={14} />}
        {copied ? 'Copied!' : 'Copy Link'}
      </button>

      {canNativeShare && (
        <button type="button" onClick={handleNativeShare} style={btnStyle}>
          <FiShare2 size={14} /> Share
        </button>
      )}

      <a href={xHref} target="_blank" rel="noopener noreferrer" aria-label="Share on X" title="Share on X" style={btnStyle}>
        <FaXTwitter size={14} />
      </a>

      <a
        href={linkedInHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
        title="Share on LinkedIn"
        style={btnStyle}
      >
        <FaLinkedinIn size={14} />
      </a>

      <a href={mailHref} aria-label="Share via Email" title="Share via Email" style={btnStyle}>
        <FiMail size={14} />
      </a>
    </div>
  );
}
