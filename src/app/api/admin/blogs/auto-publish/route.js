import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { runTrendingBlogPipeline } from '@/lib/auto-blog';

export const maxDuration = 60;

export async function POST() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const result = await runTrendingBlogPipeline({
      scheduleName: 'manual-admin-trigger',
    });
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error('Auto-publish trending blog failed:', error);
    return NextResponse.json(
      { error: error?.message || 'Could not auto-publish trending blog.' },
      { status: 500 }
    );
  }
}
