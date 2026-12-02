import { NextResponse } from 'next/server';
import { createSessionCookie, authCookieAttributes, verifyAdminPassword } from '@/lib/auth';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';

export const dynamic = 'force-dynamic';

// POST /api/auth/login  { username, password }
export async function POST(req) {
  try {
    const ip = getClientIp(req);
    const limit = checkRateLimit(`login:${ip}`, { windowMs: 15 * 60_000, max: 10 });
    if (!limit.allowed) {
      return NextResponse.json(
        { success: false, error: `Too many login attempts. Please try again in ${limit.retryAfterSec}s.` },
        { status: 429, headers: { 'Retry-After': String(limit.retryAfterSec) } }
      );
    }

    const { username, password } = await req.json();
    const result = await verifyAdminPassword(username, password);

    if (!result.configured) {
      return NextResponse.json({ success: false, error: 'Admin credentials are not configured.' }, { status: 500 });
    }
    if (!result.valid) {
      return NextResponse.json({ success: false, error: 'Invalid username or password.' }, { status: 401 });
    }

    const res = NextResponse.json({ success: true, username }, { status: 200 });
    res.cookies.set('bl_admin_session', createSessionCookie(username), authCookieAttributes());
    return res;
  } catch (e) {
    console.error('Login error:', e.message);
    return NextResponse.json({ success: false, error: 'Could not process the login request.' }, { status: 400 });
  }
}
