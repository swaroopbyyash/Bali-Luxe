import { NextResponse } from 'next/server';
import { clearCookieAttributes } from '@/lib/auth';

export const dynamic = 'force-dynamic';

// POST /api/auth/logout — clears the HttpOnly admin session cookie.
export async function POST() {
  const res = NextResponse.json({ success: true });
  res.cookies.set('bl_admin_session', '', clearCookieAttributes());
  return res;
}
