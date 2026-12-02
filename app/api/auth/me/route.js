import { NextResponse } from 'next/server';
import { requireAdmin } from '@/lib/auth';

export const dynamic = 'force-dynamic';

// GET /api/auth/me — is this request from an authenticated admin?
export async function GET(req) {
  const admin = requireAdmin(req.headers.get('cookie'));
  if (!admin) return NextResponse.json({ authed: false });
  return NextResponse.json({ authed: true, username: admin });
}
