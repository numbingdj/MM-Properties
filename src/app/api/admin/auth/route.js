import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  isAdminAuthenticated,
  isUsingDefaultCredentials,
  verifyAdminPassword,
} from '@/lib/admin-auth';

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  return NextResponse.json({
    authenticated,
    usingDefaultCredentials: isUsingDefaultCredentials(),
  });
}

function isHttpsRequest(request) {
  const proto = request.headers.get('x-forwarded-proto');
  if (proto) return proto.split(',')[0].trim() === 'https';
  return request.url.startsWith('https://');
}

export async function POST(request) {
  try {
    const body = await request.json();
    const password = String(body?.password ?? '');

    if (!verifyAdminPassword(password)) {
      return NextResponse.json({ error: 'Invalid admin password.' }, { status: 401 });
    }

    const token = createSessionToken();
    const response = NextResponse.json({
      ok: true,
      usingDefaultCredentials: isUsingDefaultCredentials(),
    });

    response.cookies.set({
      name: ADMIN_COOKIE_NAME,
      value: token,
      httpOnly: true,
      sameSite: 'lax',
      secure: isHttpsRequest(request),
      path: '/',
      maxAge: 7 * 24 * 60 * 60,
    });

    return response;
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }
}

export async function DELETE(request) {
  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: ADMIN_COOKIE_NAME,
    value: '',
    httpOnly: true,
    sameSite: 'lax',
    secure: isHttpsRequest(request),
    path: '/',
    maxAge: 0,
  });
  return response;
}
