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
    if (!body?.title || !body?.body) {
      return NextResponse.json(
        { error: 'Blog title and article body are required.' },
        { status: 400 }
      );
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
