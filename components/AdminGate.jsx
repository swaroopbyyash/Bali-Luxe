'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Lock, Loader2, ArrowLeft } from 'lucide-react';

// Gates the management portal behind server-verified HttpOnly session auth.
export default function AdminGate({ children, title = 'Dashboard' }) {
  const [state, setState] = useState('checking'); // checking | locked | authed
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [resetEmail, setResetEmail] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [resetMode, setResetMode] = useState(null); // null | 'request' | 'confirm'
  const [resetToken, setResetToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [resetInfo, setResetInfo] = useState('');

  const check = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me', { cache: 'no-store' });
      const data = await res.json();
      setState(data.authed ? 'authed' : 'locked');
      if (data.authed) setUsername(data.username || '');
    } catch {
      setState('locked');
    }
  }, []);

  useEffect(() => {
    check();
  }, [check]);

  async function handleLogin(e) {
    e.preventDefault();
    const errs = {};
    if (!username.trim()) errs.username = 'Enter your staff username.';
    if (!password) errs.password = 'Enter your password.';
    if (Object.keys(errs).length) {
      setFieldErrors(errs);
      return;
    }

    setBusy(true);
    setError('');
    setFieldErrors({});
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: username.trim(), password }),
      });
      const data = await res.json();
      if (data.success) {
        check();
      } else {
        setError(data.error || 'Invalid username or password. Check both fields and try again.');
      }
    } catch {
      setError('Could not reach the server. Check your connection and try again.');
    } finally {
      setBusy(false);
    }
  }

  async function handleRequestReset(e) {
    e.preventDefault();
    const emailTrimmed = resetEmail.trim().toLowerCase();
    if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      setFieldErrors({
        resetEmail: 'Enter the authorized Bali Luxe email address (baliluxepm@gmail.com).',
      });
      return;
    }
    setBusy(true);
    setError('');
    setFieldErrors({});
    setResetInfo('');
    try {
      const res = await fetch('/api/auth/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'request', email: emailTrimmed }),
      });
      const data = await res.json();
      if (data.success) {
        setResetInfo(data.message);
        if (data.devToken) setResetToken(data.devToken);
        setResetMode('confirm');
      } else {
        setError(data.error || 'Could not request password reset.');
      }
    } catch {
      setError('Could not reach the server. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  async function handleConfirmReset(e) {
    e.preventDefault();
    const errs = {};
    if (!resetToken.trim()) errs.resetToken = 'Paste the 15-minute reset token.';
    if (newPassword.length < 8) errs.newPassword = 'Password must be at least 8 characters.';
    if (Object.keys(errs).length) {
      setFieldErrors(errs);
      return;
    }
    setBusy(true);
    setError('');
    setFieldErrors({});
    setResetInfo('');
    try {
      const res = await fetch('/api/auth/reset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'confirm', token: resetToken.trim(), newPassword }),
      });
      const data = await res.json();
      if (data.success) {
        setResetInfo(data.message);
        setResetMode(null);
        setResetToken('');
        setNewPassword('');
        setPassword('');
      } else {
        setError(data.error || 'Invalid or expired reset token. Request a new one.');
      }
    } catch {
      setError('Could not reach the server. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  if (state === 'authed') {
    return (
      <div style={{ width: '100%', height: '100vh', maxHeight: '100vh', overflow: 'hidden', display: 'flex' }}>
        {children}
      </div>
    );
  }

  return (
    <div
      className="admin-shell"
      style={{
        background: 'var(--admin-sidebar-bg)',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-5)',
        overflowY: 'auto',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '400px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'var(--space-5)',
        }}
      >
        <Link href="/" title="Bali Luxe Home" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
          <img
            src="/images/logo-light.png"
            alt="Bali Luxe Management"
            style={{ height: '54px', width: 'auto', objectFit: 'contain', display: 'block' }}
          />
        </Link>

        <div
          style={{
            width: '100%',
            background: 'var(--admin-surface)',
            border: '1px solid var(--admin-border)',
            borderRadius: 'var(--admin-radius-outer)',
            padding: 'var(--space-6)',
            boxShadow: 'var(--shadow-hover)',
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--space-4)',
          }}
        >
          {state === 'checking' ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-3)', color: 'var(--admin-text-muted)', fontSize: '15px', padding: 'var(--space-4) 0' }}>
              <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
              <span>Checking session…</span>
            </div>
          ) : resetMode === 'request' ? (
            <form onSubmit={handleRequestReset} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <h1 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--admin-text)', margin: 0 }}>
                Reset credentials
              </h1>
              <div className="admin-form-group">
                <label htmlFor="reset-email">Authorized Bali Luxe Email</label>
                <input
                  id="reset-email"
                  type="email"
                  autoFocus
                  placeholder="baliluxepm@gmail.com"
                  value={resetEmail}
                  onChange={(e) => {
                    setResetEmail(e.target.value);
                    if (fieldErrors.resetEmail) setFieldErrors((p) => ({ ...p, resetEmail: '' }));
                  }}
                  className="admin-form-input"
                />
                {fieldErrors.resetEmail && <span className="admin-field-error">{fieldErrors.resetEmail}</span>}
              </div>
              {error && <div className="admin-field-error" role="alert">{error}</div>}
              <button type="submit" disabled={busy} className="admin-add-btn" style={{ width: '100%' }}>
                {busy ? 'Sending…' : 'Email Reset Token'}
              </button>
              <button
                type="button"
                onClick={() => { setResetMode(null); setError(''); setFieldErrors({}); }}
                className="admin-action-pill"
                style={{ width: '100%', borderColor: 'transparent' }}
              >
                <ArrowLeft size={16} /> Back to sign in
              </button>
            </form>
          ) : resetMode === 'confirm' ? (
            <form onSubmit={handleConfirmReset} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <h1 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--admin-text)', margin: 0 }}>
                Set new password
              </h1>
              {resetInfo && (
                <div style={{ fontSize: '14px', lineHeight: 1.5, color: 'var(--admin-success)', fontWeight: 500 }}>
                  {resetInfo}
                </div>
              )}
              <div className="admin-form-group">
                <label htmlFor="reset-token">Reset Token</label>
                <input
                  id="reset-token"
                  type="text"
                  value={resetToken}
                  onChange={(e) => {
                    setResetToken(e.target.value);
                    if (fieldErrors.resetToken) setFieldErrors((p) => ({ ...p, resetToken: '' }));
                  }}
                  placeholder="Paste reset token"
                  className="admin-form-input"
                />
                {fieldErrors.resetToken && <span className="admin-field-error">{fieldErrors.resetToken}</span>}
              </div>
              <div className="admin-form-group">
                <label htmlFor="reset-new-password">New Password (min 8 characters)</label>
                <input
                  id="reset-new-password"
                  type="password"
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    if (fieldErrors.newPassword) setFieldErrors((p) => ({ ...p, newPassword: '' }));
                  }}
                  autoComplete="new-password"
                  className="admin-form-input"
                />
                {fieldErrors.newPassword && <span className="admin-field-error">{fieldErrors.newPassword}</span>}
              </div>
              {error && <div className="admin-field-error" role="alert">{error}</div>}
              <button type="submit" disabled={busy} className="admin-add-btn" style={{ width: '100%' }}>
                {busy ? 'Updating…' : 'Update Password'}
              </button>
              <button
                type="button"
                onClick={() => { setResetMode(null); setError(''); setFieldErrors({}); }}
                className="admin-action-pill"
                style={{ width: '100%', borderColor: 'transparent' }}
              >
                <ArrowLeft size={16} /> Back to sign in
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <h1 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--admin-text)', margin: 0 }}>
                {title}
              </h1>
              {resetInfo && (
                <div style={{ fontSize: '14px', lineHeight: 1.5, color: 'var(--admin-success)', fontWeight: 500 }}>
                  {resetInfo}
                </div>
              )}
              <div className="admin-form-group">
                <label htmlFor="login-username">Username</label>
                <input
                  id="login-username"
                  type="text"
                  autoFocus
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    if (fieldErrors.username) setFieldErrors((p) => ({ ...p, username: '' }));
                  }}
                  autoComplete="username"
                  className="admin-form-input"
                />
                {fieldErrors.username && <span className="admin-field-error">{fieldErrors.username}</span>}
              </div>
              <div className="admin-form-group">
                <label htmlFor="login-password">Password</label>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: '' }));
                  }}
                  autoComplete="current-password"
                  className="admin-form-input"
                />
                {fieldErrors.password && <span className="admin-field-error">{fieldErrors.password}</span>}
              </div>
              {error && <div className="admin-field-error" role="alert">{error}</div>}
              <button type="submit" disabled={busy} className="admin-add-btn" style={{ width: '100%' }}>
                {busy ? <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> : <Lock size={16} />}
                {busy ? 'Signing in…' : 'Sign in'}
              </button>
              <button
                type="button"
                onClick={() => { setResetMode('request'); setError(''); setFieldErrors({}); setResetInfo(''); }}
                className="admin-action-pill"
                style={{ width: '100%', borderColor: 'transparent', color: 'var(--admin-text-muted)' }}
              >
                Forgot password?
              </button>
            </form>
          )}
        </div>

        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '13px',
            color: 'var(--admin-sidebar-muted)',
            textDecoration: 'none',
            minHeight: '44px',
          }}
        >
          <ArrowLeft size={15} /> Back to website
        </Link>
      </div>
    </div>
  );
}
