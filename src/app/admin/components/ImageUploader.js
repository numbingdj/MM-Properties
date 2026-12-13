'use client';

import { useRef, useState } from 'react';
import { upload } from '@vercel/blob/client';
import { FiUploadCloud, FiX, FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import styles from '../admin.module.css';

export default function ImageUploader({
  images = [],
  onChange,
  multiple = true,
  label = 'Property Photos',
}) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const uploadSingleFile = async (file, mode) => {
    if (mode === 'vercel-blob') {
      const blob = await upload(`uploads/${Date.now()}-${file.name}`, file, {
        access: 'public',
        handleUploadUrl: '/api/admin/upload',
      });
      return blob.url;
    }

    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch('/api/admin/upload', {
      method: 'POST',
      body: formData,
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Upload failed.');
    }
    return data.url;
  };

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList || []);
    if (files.length === 0) return;

    setUploading(true);
    setError('');
    try {
      const modeRes = await fetch('/api/admin/upload');
      const modeData = modeRes.ok ? await modeRes.json() : { mode: 'local-uploads' };
      const mode = modeData.mode || 'local-uploads';

      const uploadedUrls = [];
      for (const file of files) {
        const url = await uploadSingleFile(file, mode);
        uploadedUrls.push(url);
      }

      if (multiple) {
        onChange([...images, ...uploadedUrls]);
      } else {
        onChange([uploadedUrls[0]]);
      }
    } catch (err) {
      setError(err?.message || 'Could not upload image.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  const removeImage = async (idx) => {
    const targetUrl = images[idx];
    const next = images.filter((_, i) => i !== idx);
    onChange(next);
    if (targetUrl) {
      fetch(`/api/admin/upload?url=${encodeURIComponent(targetUrl)}`, { method: 'DELETE' }).catch(() => {});
    }
  };

  const makeCover = (idx) => {
    if (idx === 0) return;
    const next = [images[idx], ...images.filter((_, i) => i !== idx)];
    onChange(next);
  };

  const moveImage = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= images.length) return;
    const next = [...images];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange(next);
  };

  return (
    <div style={{ display: 'grid', gap: '10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
        <span className={styles.label}>{label}</span>
        <span style={{ fontSize: '11px', color: 'var(--text-light)' }}>
          JPEG, PNG, WebP, AVIF &bull; Max 10 MB
        </span>
      </div>

      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
        }}
        style={{
          border: '1.5px dashed var(--border)',
          borderRadius: '12px',
          padding: '20px',
          textAlign: 'center',
          background: 'var(--bg)',
          cursor: 'pointer',
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple={multiple}
          style={{ display: 'none' }}
          onChange={(e) => handleFiles(e.target.files)}
        />
        <FiUploadCloud size={26} style={{ color: 'var(--primary)', marginBottom: '6px' }} />
        <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--primary)' }}>
          {uploading ? 'Uploading image(s)...' : 'Click or drag & drop images here'}
        </div>
        <div style={{ fontSize: '12px', color: 'var(--text-light)', marginTop: '2px' }}>
          {multiple ? 'First image is used as the cover photo' : 'Uploads a cover image for this article'}
        </div>
      </div>

      {error && <div style={{ color: '#b42318', fontSize: '12px', fontWeight: 600 }}>{error}</div>}

      {images.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '10px' }}>
          {images.map((url, idx) => (
            <div
              key={`${url}-${idx}`}
              style={{
                position: 'relative',
                borderRadius: '10px',
                overflow: 'hidden',
                border: idx === 0 ? '2px solid var(--secondary)' : '1px solid var(--border)',
                background: '#f2f0ea',
                aspectRatio: '4 / 3',
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt={`Uploaded preview ${idx + 1}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              {idx === 0 && multiple && (
                <span
                  style={{
                    position: 'absolute',
                    left: '6px',
                    top: '6px',
                    background: 'var(--secondary)',
                    color: '#fff',
                    fontSize: '10px',
                    fontWeight: 700,
                    padding: '2px 6px',
                    borderRadius: '4px',
                  }}
                >
                  Cover
                </span>
              )}
              <div style={{ position: 'absolute', right: '6px', top: '6px', display: 'flex', gap: '4px' }}>
                {multiple && idx > 0 && (
                  <button
                    type="button"
                    title="Move left"
                    aria-label="Move photo left"
                    onClick={() => moveImage(idx, -1)}
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '6px',
                      background: 'rgba(24,49,45,0.85)',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <FiChevronLeft size={13} />
                  </button>
                )}
                {multiple && idx < images.length - 1 && (
                  <button
                    type="button"
                    title="Move right"
                    aria-label="Move photo right"
                    onClick={() => moveImage(idx, 1)}
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '6px',
                      background: 'rgba(24,49,45,0.85)',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <FiChevronRight size={13} />
                  </button>
                )}
                {idx > 0 && multiple && (
                  <button
                    type="button"
                    title="Set as cover"
                    onClick={() => makeCover(idx)}
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '6px',
                      background: 'rgba(24,49,45,0.85)',
                      color: '#caa66a',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <FiStar size={12} />
                  </button>
                )}
                <button
                  type="button"
                  title="Remove image"
                  onClick={() => removeImage(idx)}
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '6px',
                    background: 'rgba(180,35,24,0.9)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FiX size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
