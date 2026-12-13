import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { deleteBlog, updateBlog } from '@/lib/store';

export async function PATCH(request, { params }) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;
    const updates = await request.json();
    const blog = await updateBlog(id, updates);
    if (!blog) {
      return NextResponse.json({ error: 'Blog post not found.' }, { status: 404 });
    }
    revalidatePath('/guides');
    revalidatePath(`/guides/${blog.slug}`);
    revalidatePath('/sitemap.xml');
    return NextResponse.json({ blog });
  } catch (error) {
    console.error('Failed to update blog:', error);
    return NextResponse.json({ error: 'Could not update blog post.' }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const deleted = await deleteBlog(id);
  if (!deleted) {
    return NextResponse.json({ error: 'Blog post not found.' }, { status: 404 });
  }
  revalidatePath('/guides');
  revalidatePath('/sitemap.xml');
  return NextResponse.json({ ok: true });
}
