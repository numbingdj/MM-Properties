import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { getAnalyticsSummary } from '@/lib/store';

export async function GET(request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const daysParam = Number(searchParams.get('days') || 14);
  const days = [7, 14, 30].includes(daysParam) ? daysParam : 14;

  const summary = await getAnalyticsSummary(days);
  return NextResponse.json(summary);
}
