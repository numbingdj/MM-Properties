'use client';

import Link from 'next/link';

export default function ErrorPage({ reset }) {
  return (
    <main id="main-content" style={{ minHeight: '70vh', display: 'grid', placeItems: 'center', padding: '48px 24px', background: 'var(--bg)' }}>
      <div className="content-card" style={{ maxWidth: '540px', textAlign: 'center', padding: '40px 28px' }}>
        <span className="section-badge" style={{ margin: '0 auto 12px' }}>Temporary Error</span>
        <h1 style={{ fontSize: '30px', color: 'var(--primary)', marginBottom: '12px' }}>Something went wrong</h1>
        <p style={{ marginBottom: '24px', color: 'var(--text-light)' }}>
          The page could not be loaded right now. Please try again or return to MM Properties.
        </p>
        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary" type="button" onClick={() => reset()}>
            Try Again
          </button>
          <Link href="/" className="btn-outline">
            Return Home
          </Link>
        </div>
      </div>
    </main>
  );
}
