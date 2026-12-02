import { NextResponse } from 'next/server';
import { createResetToken, verifyResetToken, saveAdminPassword } from '@/lib/auth';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';

export const dynamic = 'force-dynamic';

const AUTHORIZED_RESET_EMAIL = (process.env.ADMIN_RESET_EMAIL || 'baliluxepm@gmail.com').trim().toLowerCase();

async function sendResetEmail(toEmail, token) {
  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) return { sent: false, reason: 'RESEND_API_KEY not configured' };

  const fromEmail = process.env.RESEND_FROM_EMAIL || 'Bali Luxe Portal <onboarding@resend.dev>';
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${resendKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      subject: 'Bali Luxe Management Portal — Credential Reset Token',
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, sans-serif; color: #111214; max-width: 520px; line-height: 1.55;">
          <h2 style="margin-bottom: 12px;">Bali Luxe Management Portal</h2>
          <p>Use this 15-minute reset token to set a new dashboard password:</p>
          <p style="background: #f6f6f7; border: 1px solid #e5e7eb; border-radius: 8px; padding: 12px 16px; font-family: monospace; word-break: break-all;">
            ${token}
          </p>
          <p style="color: #525866; font-size: 14px;">If you did not request a password reset, you can safely ignore this email.</p>
        </div>
      `,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => '');
    throw new Error(`Resend failed (${res.status}): ${errText}`);
  }
  return { sent: true };
}

// POST /api/auth/reset
// { action: 'request', email }
// { action: 'confirm', token, newPassword }
export async function POST(req) {
  try {
    const ip = getClientIp(req);
    const limit = checkRateLimit(`auth-reset:${ip}`, { windowMs: 15 * 60_000, max: 5 });
    if (!limit.allowed) {
      return NextResponse.json(
        { success: false, error: `Too many reset requests. Please try again in ${limit.retryAfterSec}s.` },
        { status: 429, headers: { 'Retry-After': String(limit.retryAfterSec) } }
      );
    }

    const body = await req.json();

    if (body.action === 'request') {
      const email = String(body.email || '').trim().toLowerCase();
      const expectedUser = process.env.ADMIN_USERNAME;
      if (!expectedUser) {
        return NextResponse.json({ success: false, error: 'Admin account is not configured.' }, { status: 500 });
      }

      if (!email || email !== AUTHORIZED_RESET_EMAIL) {
        return NextResponse.json(
          {
            success: false,
            error: `Credential reset is restricted to the authorized Bali Luxe email (${AUTHORIZED_RESET_EMAIL}).`,
          },
          { status: 403 }
        );
      }

      const token = createResetToken(expectedUser);
      let emailDispatched = false;
      try {
        const mailRes = await sendResetEmail(AUTHORIZED_RESET_EMAIL, token);
        emailDispatched = mailRes.sent;
      } catch (mailErr) {
        console.warn('[AUTH RESET EMAIL] Delivery failed:', mailErr.message);
      }

      console.info(`[AUTH RESET -> ${AUTHORIZED_RESET_EMAIL}] 15-minute reset token: ${token}`);

      return NextResponse.json({
        success: true,
        message: emailDispatched
          ? `Reset token emailed to ${AUTHORIZED_RESET_EMAIL}.`
          : `Reset token generated for ${AUTHORIZED_RESET_EMAIL}. Configure RESEND_API_KEY to send live emails, or use the server token below.`,
        ...(process.env.NODE_ENV !== 'production' ? { devToken: token } : {}),
      });
    }

    if (body.action === 'confirm') {
      const token = String(body.token || '').trim();
      const newPassword = String(body.newPassword || '');

      if (newPassword.length < 8) {
        return NextResponse.json(
          { success: false, error: 'New password must be at least 8 characters.' },
          { status: 400 }
        );
      }

      const verifiedUser = verifyResetToken(token);
      if (!verifiedUser || verifiedUser !== process.env.ADMIN_USERNAME) {
        return NextResponse.json(
          { success: false, error: 'Invalid or expired reset token.' },
          { status: 400 }
        );
      }

      await saveAdminPassword(newPassword);
      return NextResponse.json({
        success: true,
        message: 'Password updated successfully. You can now sign in with your new password.',
      });
    }

    return NextResponse.json({ success: false, error: 'Invalid reset action.' }, { status: 400 });
  } catch (e) {
    console.error('Password reset error:', e.message);
    return NextResponse.json({ success: false, error: 'Could not process password reset.' }, { status: 400 });
  }
}
