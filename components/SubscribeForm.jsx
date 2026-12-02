'use client';

import { useState } from 'react';

export default function SubscribeForm() {
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const emailVal = form.email?.value;
    if (!emailVal || !emailVal.includes('@')) return;

    setSubmitting(true);
    try {
      await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'newsletter',
          email: emailVal.trim(),
          source: 'subscribe_form',
        }),
      });
      setDone(true);
    } catch {
      setDone(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="subscribe-form"
    >
      {done ? (
        <p className="subscribe-form-success">
          Thank you — you&apos;re subscribed to our newsletter.
        </p>
      ) : (
        <>
          <input
            type="email"
            name="email"
            placeholder="Join Our Newsletter"
            required
            disabled={submitting}
            className="subscribe-form-input"
          />
          <button
            type="submit"
            disabled={submitting}
            className="subscribe-form-btn"
          >
            {submitting ? 'SUBSCRIBING...' : 'SUBSCRIBE NOW'}
          </button>
        </>
      )}
    </form>
  );
}
