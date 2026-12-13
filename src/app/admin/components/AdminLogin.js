'use client';

import { useState } from 'react';
import Link from 'next/link';
import { FiLock, FiArrowRight } from 'react-icons/fi';

export default function AdminLogin({ onSuccess, usingDefaultCredentials }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Authentication failed.');
      } else {
        onSuccess();
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        background: 'linear-gradient(135deg, #18312d 0%, #24483f 100%)',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '420px',
          background: '#fff',
          borderRadius: '18px',
          padding: '32px',
          boxShadow: '0 24px 64px rgba(0,0,0,0.28)',
        }}
      >
        <div
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: '#f4ede1',
            color: '#18312d',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px',
          }}
        >
          <FiLock size={22} />
        </div>

        <h1 style={{ fontSize: '26px', color: '#18312d', marginBottom: '6px' }}>
          MM Properties Admin
        </h1>
        <p style={{ fontSize: '14px', color: '#66716e', marginBottom: '22px' }}>
          Sign in to post flats, track site analytics, and publish Mumbai buyer guides.
        </p>

        {usingDefaultCredentials && (
          <div
            style={{
              background: '#f4ede1',
              border: '1px solid #caa66a',
              borderRadius: '10px',
              padding: '10px 12px',
              fontSize: '12px',
              color: '#5c4317',
              marginBottom: '16px',
              lineHeight: 1.5,
            }}
          >
            <strong>Dev Mode:</strong> Set <code>ADMIN_PASSWORD</code> in <code>.env</code> for production. Default password: <code>mmprops@admin2026</code>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '14px' }}>
          <div>
            <label
              htmlFor="admin-password"
              style={{ display: 'block', fontSize: '12px', fontWeight: 700, color: '#66716e', textTransform: 'uppercase', marginBottom: '6px' }}
            >
              Admin Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              style={{
                width: '100%',
                padding: '12px 14px',
                borderRadius: '10px',
                border: '1px solid #dedfd8',
                background: '#faf9f6',
                fontSize: '15px',
              }}
            />
          </div>

          {error && (
            <div style={{ color: '#b42318', fontSize: '13px', fontWeight: 600 }}>{error}</div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
            style={{ width: '100%', justifyContent: 'center', display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px' }}
          >
            {loading ? 'Signing in...' : 'Open Admin Dashboard'} <FiArrowRight />
          </button>
        </form>

        <div style={{ marginTop: '20px', textAlign: 'center' }}>
          <Link href="/" style={{ fontSize: '13px', color: '#66716e', textDecoration: 'underline' }}>
            &larr; Return to MM Properties website
          </Link>
        </div>
      </div>
    </div>
  );
}
