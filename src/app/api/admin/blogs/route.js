import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { createBlog, getBlogs } from '@/lib/store';

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const blogs = await getBlogs({ includeDrafts: true });
  return NextResponse.json({ blogs });
}

export async function POST(request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const isPublishing = body?.published !== false;
    if (!body?.title || !body?.body) {
      return NextResponse.json(
        { error: 'Blog title and article body are required.' },
        { status: 400 }
      );
    }

    if (isPublishing) {
      const missing = [];
      if (String(body.title).trim().length < 8) missing.push('Title (min 8 chars)');
      if (String(body.quickAnswer || '').trim().length < 20) missing.push('Quick Answer summary');
      if (String(body.metaDescription || '').trim().length < 30) missing.push('SEO Meta Description');
      if (String(body.body).trim().length < 150) missing.push('Article Body (min 150 chars)');
      if (missing.length > 0) {
        return NextResponse.json(
          { error: `Cannot publish with missing fields: ${missing.join(', ')}. Save as draft or complete all required fields.` },
          { status: 400 }
        );
      }
      if (!body.coverImage) {
        body.coverImage = `/api/og/blog?title=${encodeURIComponent(body.title)}&category=${encodeURIComponent(body.category || 'Market Insights')}&readTime=${encodeURIComponent(body.readTime || '5 min read')}`;
      }
    }

    const blog = await createBlog(body);
    revalidatePath('/guides');
    revalidatePath(`/guides/${blog.slug}`);
    revalidatePath('/sitemap.xml');
    return NextResponse.json({ blog }, { status: 201 });
  } catch (error) {
    console.error('Failed to create blog:', error);
    return NextResponse.json({ error: 'Could not publish blog post.' }, { status: 500 });
  }
}
