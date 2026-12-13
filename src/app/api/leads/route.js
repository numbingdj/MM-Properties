import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/site-config';
import { recordLead } from '@/lib/store';

const MAX_BODY_SIZE = 16 * 1024;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 8;
const rateLimitStore = new Map();

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function cleanField(value, maxLength = 100) {
  return String(value ?? '').trim().slice(0, maxLength);
}

function pruneRateLimitStore(now) {
  if (rateLimitStore.size < 500) return;
  for (const [key, entry] of rateLimitStore.entries()) {
    if (now - entry.startedAt >= RATE_LIMIT_WINDOW_MS) {
      rateLimitStore.delete(key);
    }
  }
}

export async function POST(request) {
  try {
    const origin = request.headers.get('origin');
    const host = request.headers.get('host');
    if (origin && host) {
      try {
        const originHost = new URL(origin).host;
        if (originHost !== host && !originHost.endsWith('mmproperty.in')) {
          return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
        }
      } catch {
        return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
      }
    }

    const forwardedFor = request.headers.get('x-forwarded-for') || '';
    const ip = forwardedFor.split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown';
    const now = Date.now();
    pruneRateLimitStore(now);

    const existing = rateLimitStore.get(ip);
    const requestLog =
      existing && now - existing.startedAt < RATE_LIMIT_WINDOW_MS ? existing : { startedAt: now, count: 0 };
    requestLog.count += 1;
    rateLimitStore.set(ip, requestLog);

    if (requestLog.count > RATE_LIMIT_MAX_REQUESTS) {
      return NextResponse.json({ error: 'Too many requests. Please try again shortly.' }, { status: 429 });
    }

    const contentLength = Number(request.headers.get('content-length') || 0);
    if (contentLength > MAX_BODY_SIZE) {
      return NextResponse.json({ error: 'Submission is too large.' }, { status: 413 });
    }

    const body = await request.json();

    if (body.website) {
      return NextResponse.json({ ok: true });
    }

    const name = cleanField(body.name, 100);
    const phone = cleanField(body.phone, 15).replace(/\s+/g, '');
    const email = cleanField(body.email, 150);
    const location = cleanField(body.location, 80);
    const budget = cleanField(body.budget, 80);
    const bhk = cleanField(body.bhk, 40);
    const timeline = cleanField(body.timeline, 60);
    const source = cleanField(body.source, 60) || 'website';
    const consent = body.consent === true;

    if (!name || !/^[6-9]\d{9}$/.test(phone)) {
      return NextResponse.json(
        { error: 'Please provide a valid name and 10-digit Indian mobile number.' },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
    }

    if (!consent) {
      return NextResponse.json({ error: 'Please confirm that we may contact you about this enquiry.' }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.LEAD_NOTIFICATION_EMAIL || SITE_CONFIG.email;
    const fromEmail = process.env.RESEND_FROM_EMAIL || `${SITE_CONFIG.brandName} <leads@mmproperty.in>`;

    await recordLead({
      name,
      phone,
      email,
      location,
      budget,
      bhk,
      timeline,
      source,
      flatSlug: cleanField(body.flatSlug, 120),
    }).catch((err) => console.error('Failed to record lead in store:', err));

    if (!apiKey) {
      return NextResponse.json({ ok: true, stored: true });
    }

    const submittedAt = new Date().toISOString();
    const subject = `New MM Properties enquiry — ${escapeHtml(name)} (${escapeHtml(location || 'Mumbai')})`;
    const html = `
      <h2>New property consultation request</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email || 'Not provided')}</p>
      <p><strong>Preferred location:</strong> ${escapeHtml(location || 'Not provided')}</p>
      <p><strong>Budget:</strong> ${escapeHtml(budget || 'Not provided')}</p>
      <p><strong>Property type:</strong> ${escapeHtml(bhk || 'Not provided')}</p>
      <p><strong>Timeline:</strong> ${escapeHtml(timeline || 'Not provided')}</p>
      <p><strong>Form source:</strong> ${escapeHtml(source)}</p>
      <p><strong>Submitted:</strong> ${escapeHtml(submittedAt)}</p>
    `;

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipient],
        reply_to: email || undefined,
        subject,
        html,
      }),
    });

    if (!resendResponse.ok) {
      const details = await resendResponse.text();
      console.error('Resend delivery failed:', details);
      return NextResponse.json(
        { error: 'We could not send your request right now. Please call or WhatsApp us.' },
        { status: 502 }
      );
    }

    const leadWebhook = process.env.LEAD_WEBHOOK_URL;
    if (leadWebhook) {
      await fetch(leadWebhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, location, budget, bhk, timeline, source, consent, submittedAt }),
      }).catch((error) => console.error('Lead webhook failed:', error));
    }

    if (email) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [email],
          subject: 'MM Properties received your enquiry',
          html: `<h2>Thank you for contacting ${escapeHtml(SITE_CONFIG.brandName)}</h2><p>We received your property enquiry and our advisor will contact you during business hours (${escapeHtml(SITE_CONFIG.officeHours.display)}).</p><p>${escapeHtml(SITE_CONFIG.brandName)}<br>${escapeHtml(SITE_CONFIG.address.display)}<br>${escapeHtml(SITE_CONFIG.phoneDisplay)}<br>${escapeHtml(SITE_CONFIG.mahareraLabel)}</p>`,
        }),
      }).catch((error) => console.error('Lead acknowledgement failed:', error));
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Lead submission failed:', error);
    return NextResponse.json({ error: 'Invalid submission.' }, { status: 400 });
  }
}
