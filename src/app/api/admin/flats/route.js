import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { createFlat, getFlats } from '@/lib/store';

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const flats = await getFlats({ includeDrafts: true });
  return NextResponse.json({ flats });
}

export async function POST(request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body?.title || !body?.priceDisplay || !body?.carpetAreaSqft) {
      return NextResponse.json(
        { error: 'Title, price, and carpet area are required.' },
        { status: 400 }
      );
    }

    const flat = await createFlat(body);
    revalidatePath('/');
    revalidatePath('/flats');
    revalidatePath(`/areas/${flat.areaSlug}`);
    revalidatePath('/sitemap.xml');
    return NextResponse.json({ flat }, { status: 201 });
  } catch (error) {
    console.error('Failed to create flat:', error);
    return NextResponse.json({ error: 'Could not create flat listing.' }, { status: 500 });
  }
}
