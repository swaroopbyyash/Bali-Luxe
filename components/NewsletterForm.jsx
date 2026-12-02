'use client';
import { useState } from 'react';

export default function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | ok | err

  async function submit(e) {
    e.preventDefault();
    if (!email.includes('@')) return;
    setStatus('sending');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind: 'newsletter', email }),
      });
      const json = await res.json();
      setStatus(json.ok ? 'ok' : 'err');
      if (json.ok) setEmail('');
    } catch {
      setStatus('err');
    }
  }

  if (status === 'ok') {
    return (
      <p style={{ color: 'var(--accent)', fontSize: '15px', fontWeight: 600 }}>
        You're on the list — new properties land in your inbox first.
      </p>
    );
  }

  return (
    <form onSubmit={submit} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email to receive info on new properties."
        style={{
          flex: '1 1 240px',
          padding: '12px 14px',
          border: '1px solid var(--line)',
          background: '#fff',
          fontSize: '15px',
          fontFamily: 'inherit',
          outline: 'none',
        }}
      />
      <button type="submit" className="btn gold" disabled={status === 'sending'}>
        {status === 'sending' ? 'Subscribing…' : 'Subscribe Now'}
      </button>
      {status === 'err' && <span style={{ color: '#a33', fontSize: '13px', alignSelf: 'center' }}>Could not subscribe — try again.</span>}
    </form>
  );
}
