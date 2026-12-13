import { NextResponse } from 'next/server';
import { trackAnalyticsEvent } from '@/lib/store';

const ALLOWED_TYPES = new Set(['page_view', 'whatsapp_click', 'call_click', 'share_click', 'lead']);

export async function POST(request) {
  try {
    const body = await request.json();
    const type = ALLOWED_TYPES.has(body?.type) ? body.type : 'page_view';
    const path = String(body?.path || '/').slice(0, 200);
    const slug = String(body?.slug || '').slice(0, 120);
    const title = String(body?.title || '').slice(0, 160);

    // Do not track admin dashboard views as public traffic
    if (path.startsWith('/admin')) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    await trackAnalyticsEvent({ type, path, slug, title });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
