import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { generateFullBlogFromTitle } from '@/lib/auto-blog';

export async function POST(request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const inputTitle = String(body?.title || '').trim();
    const notes = String(body?.notes || '').trim();
    const category = String(body?.category || '').trim();

    if (inputTitle.length < 5) {
      return NextResponse.json({ error: 'Please enter a blog title (at least 5 characters).' }, { status: 400 });
    }

    const generated = await generateFullBlogFromTitle({ title: inputTitle, notes, category });
    return NextResponse.json({ generated });
  } catch (error) {
    console.error('AI blog generation failed:', error);
    return NextResponse.json(
      { error: error?.message || 'Could not generate blog post with AI.' },
      { status: 500 }
    );
  }
}
