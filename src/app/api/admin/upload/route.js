import { NextResponse } from 'next/server';
import { handleUpload } from '@vercel/blob/client';
import { del } from '@vercel/blob';
import fs from 'fs/promises';
import path from 'path';
import { isAdminAuthenticated } from '@/lib/admin-auth';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

function sanitizeFilename(name) {
  return String(name || 'image.jpg')
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]/g, '-')
    .replace(/-+/g, '-');
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return NextResponse.json({
    mode: process.env.BLOB_READ_WRITE_TOKEN ? 'vercel-blob' : 'local-uploads',
  });
}

export async function POST(request) {
  const contentType = request.headers.get('content-type') || '';

  // 1. Vercel Blob client upload token exchange
  if (contentType.includes('application/json')) {
    if (!process.env.BLOB_READ_WRITE_TOKEN) {
      return NextResponse.json(
        { error: 'BLOB_READ_WRITE_TOKEN is not configured.' },
        { status: 400 }
      );
    }

    try {
      const body = await request.json();
      const jsonResponse = await handleUpload({
        body,
        request,
        onBeforeGenerateToken: async () => {
          const authed = await isAdminAuthenticated();
          if (!authed) {
            throw new Error('Unauthorized');
          }
          return {
            allowedContentTypes: ALLOWED_TYPES,
            maximumSizeInBytes: MAX_FILE_BYTES,
            addRandomSuffix: true,
          };
        },
        onUploadCompleted: async () => {
          // Upload URL is saved when the admin submits the flat or blog form
        },
      });
      return NextResponse.json(jsonResponse);
    } catch (error) {
      const status = error?.message === 'Unauthorized' ? 401 : 400;
      return NextResponse.json({ error: error?.message || 'Upload failed.' }, { status });
    }
  }

  // 2. Local filesystem fallback (multipart/form-data) when BLOB_READ_WRITE_TOKEN is not set
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    if (!file || typeof file.arrayBuffer !== 'function') {
      return NextResponse.json({ error: 'No image file provided.' }, { status: 400 });
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: 'Only JPEG, PNG, WebP, or AVIF images are allowed.' },
        { status: 400 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    if (buffer.byteLength > MAX_FILE_BYTES) {
      return NextResponse.json({ error: 'Image must be 10 MB or smaller.' }, { status: 400 });
    }

    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    await fs.mkdir(uploadsDir, { recursive: true });
    const filename = `${Date.now()}-${sanitizeFilename(file.name)}`;
    await fs.writeFile(path.join(uploadsDir, filename), buffer);

    return NextResponse.json({ url: `/uploads/${filename}`, mode: 'local-uploads' });
  } catch (error) {
    console.error('Local upload failed:', error);
    return NextResponse.json(
      { error: 'Could not save uploaded image locally. Configure BLOB_READ_WRITE_TOKEN for production.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const targetUrl = searchParams.get('url') || '';

  if (targetUrl.includes('blob.vercel-storage.com') && process.env.BLOB_READ_WRITE_TOKEN) {
    await del(targetUrl).catch(() => {});
  } else if (targetUrl.startsWith('/uploads/')) {
    const safeName = path.basename(targetUrl);
    await fs.unlink(path.join(process.cwd(), 'public', 'uploads', safeName)).catch(() => {});
  }

  return NextResponse.json({ ok: true });
}
