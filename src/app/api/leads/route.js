import { NextResponse } from 'next/server';

const MAX_BODY_SIZE = 16 * 1024;

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export async function POST(request) {
  try {
    const contentLength = Number(request.headers.get('content-length') || 0);
    if (contentLength > MAX_BODY_SIZE) {
      return NextResponse.json({ error: 'Submission is too large.' }, { status: 413 });
    }

    const body = await request.json();

    if (body.website) {
      return NextResponse.json({ ok: true });
    }

    const name = String(body.name || '').trim();
    const phone = String(body.phone || '').trim();
    const email = String(body.email || '').trim();
    const location = String(body.location || '').trim();
    const budget = String(body.budget || '').trim();
    const bhk = String(body.bhk || '').trim();
    const timeline = String(body.timeline || '').trim();

    if (!name || !/^[6-9]\d{9}$/.test(phone)) {
      return NextResponse.json({ error: 'Please provide a valid name and 10-digit phone number.' }, { status: 400 });
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.LEAD_NOTIFICATION_EMAIL || 'mmprops7@gmail.com';

    if (!apiKey) {
      return NextResponse.json(
        { error: 'Email notifications are not configured yet.' },
        { status: 503 }
      );
    }

    const subject = `New MM Properties enquiry — ${escapeHtml(name)}`;
    const html = `
      <h2>New property consultation request</h2>
      <p><strong>Name:</strong> ${escapeHtml(name)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
      <p><strong>Email:</strong> ${escapeHtml(email || 'Not provided')}</p>
      <p><strong>Preferred location:</strong> ${escapeHtml(location || 'Not provided')}</p>
      <p><strong>Budget:</strong> ${escapeHtml(budget || 'Not provided')}</p>
      <p><strong>Property type:</strong> ${escapeHtml(bhk || 'Not provided')}</p>
      <p><strong>Timeline:</strong> ${escapeHtml(timeline || 'Not provided')}</p>
      <p><strong>Submitted:</strong> ${escapeHtml(new Date().toISOString())}</p>
    `;

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || 'MM Properties <onboarding@resend.dev>',
        to: [recipient],
        reply_to: email || undefined,
        subject,
        html,
      }),
    });

    if (!resendResponse.ok) {
      const details = await resendResponse.text();
      console.error('Resend delivery failed:', details);
      return NextResponse.json({ error: 'We could not send your request. Please try again or call us.' }, { status: 502 });
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Lead submission failed:', error);
    return NextResponse.json({ error: 'Invalid submission.' }, { status: 400 });
  }
}
