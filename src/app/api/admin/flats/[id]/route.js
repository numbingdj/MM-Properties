import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { deleteFlat, updateFlat } from '@/lib/store';

export async function PATCH(request, { params }) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { id } = await params;
    const updates = await request.json();
    const flat = await updateFlat(id, updates);
    if (!flat) {
      return NextResponse.json({ error: 'Flat not found.' }, { status: 404 });
    }
    revalidatePath('/');
    revalidatePath('/flats');
    revalidatePath(`/flats/${flat.slug}`);
    revalidatePath(`/areas/${flat.areaSlug}`);
    revalidatePath('/sitemap.xml');
    return NextResponse.json({ flat });
  } catch (error) {
    console.error('Failed to update flat:', error);
    return NextResponse.json({ error: 'Could not update flat.' }, { status: 500 });
  }
}

export async function DELETE(_request, { params }) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await params;
  const deleted = await deleteFlat(id);
  if (!deleted) {
    return NextResponse.json({ error: 'Flat not found.' }, { status: 404 });
  }
  revalidatePath('/');
  revalidatePath('/flats');
  revalidatePath('/areas/[slug]', 'page');
  revalidatePath('/sitemap.xml');
  return NextResponse.json({ ok: true });
}
