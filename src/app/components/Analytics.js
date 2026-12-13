'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';

export default function Analytics() {
  const pathname = usePathname();
  const measurementId = process.env.NEXT_PUBLIC_GA_ID;
  const [consent, setConsent] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('mm_analytics_consent');
    setConsent(stored === 'accepted');
  }, []);

  // First-party lightweight page-view tracking for Admin Analytics
  useEffect(() => {
    if (!pathname || pathname.startsWith('/admin')) return;
    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'page_view',
        path: pathname,
        title: typeof document !== 'undefined' ? document.title : pathname,
      }),
      keepalive: true,
    }).catch(() => {});
  }, [pathname]);

  // Track WhatsApp, Phone Call & Share CTA clicks across the site
  useEffect(() => {
    const sendTrack = (payload) => {
      const body = JSON.stringify(payload);
      if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
        const blob = new Blob([body], { type: 'application/json' });
        if (navigator.sendBeacon('/api/analytics/track', blob)) return;
      }
      fetch('/api/analytics/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true,
      }).catch(() => {});
    };

    const handleClick = (event) => {
      const waLink = event.target?.closest?.('a[href*="wa.me"], [data-track-whatsapp="true"]');
      if (waLink) {
        const slug = waLink.getAttribute('data-track-slug') || '';
        sendTrack({
          type: 'whatsapp_click',
          path: window.location.pathname,
          slug,
          title: slug ? `WhatsApp Enquiry: ${slug}` : `WhatsApp Click on ${window.location.pathname}`,
        });
        return;
      }

      const telLink = event.target?.closest?.('a[href^="tel:"]');
      if (telLink) {
        sendTrack({
          type: 'call_click',
          path: window.location.pathname,
          title: `Phone Call Click on ${window.location.pathname}`,
        });
        return;
      }

      const shareBtn = event.target?.closest?.('[data-track-share="true"]');
      if (shareBtn) {
        sendTrack({
          type: 'share_click',
          path: window.location.pathname,
          title: `Shared ${window.location.pathname}`,
        });
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  if (!measurementId) return null;

  const updateConsent = (value) => {
    localStorage.setItem('mm_analytics_consent', value);
    setConsent(value === 'accepted');
  };

  return (
    <>
      {consent === true && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${measurementId}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      {consent === null && (
        <div
          style={{
            position: 'fixed',
            zIndex: 2000,
            left: '16px',
            right: '16px',
            bottom: '16px',
            maxWidth: '520px',
            margin: '0 auto',
            padding: '16px',
            borderRadius: '10px',
            background: '#18312d',
            color: '#fff',
            boxShadow: '0 16px 48px rgba(24,49,45,.24)',
          }}
          role="dialog"
          aria-label="Analytics consent"
        >
          <p style={{ marginBottom: '12px', fontSize: '14px', lineHeight: 1.5 }}>
            We use optional analytics to understand website usage. You can accept or decline.
          </p>
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={() => updateConsent('declined')}
              style={{
                padding: '10px 14px',
                borderRadius: '6px',
                background: 'transparent',
                color: '#fff',
                border: '1px solid rgba(255,255,255,.3)',
              }}
            >
              Decline
            </button>
            <button
              type="button"
              onClick={() => updateConsent('accepted')}
              style={{ padding: '10px 14px', borderRadius: '6px', background: '#c86440', color: '#fff' }}
            >
              Accept
            </button>
          </div>
        </div>
      )}
    </>
  );
}
