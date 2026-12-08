'use client';

export default function ErrorPage({ reset }) {
  return (
    <main id="main-content" style={{ minHeight: '70vh', display: 'grid', placeItems: 'center', padding: '48px 24px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: '600px', textAlign: 'center' }}>
        <h1 style={{ marginBottom: '16px' }}>Something went wrong</h1>
        <p style={{ marginBottom: '24px', color: 'var(--text-light)' }}>The page could not be loaded. Please try again or contact MM Properties.</p>
        <button className="btn-primary" type="button" onClick={() => reset()}>Try Again</button>
      </div>
    </main>
  );
}
