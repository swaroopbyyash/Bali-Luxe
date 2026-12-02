'use client';
import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function ContactForm({ listing, defaultTopic = 'Monthly Villa Sanctuary' }) {
  const [status, setStatus] = useState('idle');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [values, setValues] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: defaultTopic,
    preferredDate: '',
    travelers: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  async function submit(e) {
    e.preventDefault();
    const nextErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Enter your full name so our concierge knows who to address.';
    }
    const emailTrimmed = values.email.trim();
    if (!emailTrimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      nextErrors.email = 'Enter a valid email address (for example, you@example.com).';
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setServerError('');
    setStatus('sending');

    const formattedMessage = [
      values.message ? `Special Requests: ${values.message}` : '',
      values.inquiryType ? `Inquiry Type: ${values.inquiryType}` : '',
      values.preferredDate ? `Preferred Dates: ${values.preferredDate}` : '',
      values.travelers ? `Number of Guests: ${values.travelers}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'enquiry',
          listing,
          name: values.name,
          email: values.email,
          phone: values.phone,
          topics: [values.inquiryType],
          message: formattedMessage,
        }),
      });

      const json = await res.json();
      if (json.ok) {
        setStatus(json.warned ? 'warn' : 'ok');
        setValues({
          name: '',
          email: '',
          phone: '',
          inquiryType: defaultTopic,
          preferredDate: '',
          travelers: '',
          message: '',
        });
      } else {
        setStatus('err');
      }
    } catch {
      setStatus('err');
    }
  }

  if (status === 'ok' || status === 'warn') {
    return (
      <div className="contact-form-success">
        <div className="contact-success-icon">
          <CheckCircle2 size={26} />
        </div>
        <h3 className="contact-success-heading">
          Inquiry Successfully Received
        </h3>
        <p className="contact-success-text">
          Thank you for reaching out. Our private concierge team will review your dates and confirm availability within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="pill light"
        >
          Send Another Request
        </button>
      </div>
    );
  }

  const topicOptions = [
    'Monthly Villa Sanctuary',
    'Private Villa Acquisition',
    'Villa Management Partnership',
    'Bespoke Concierge & Events',
  ];

  return (
    <form onSubmit={submit} noValidate className="contact-form-card">
      <div className="contact-form-header">
        <h2 className="contact-form-heading">Send an Inquiry</h2>
        <p className="contact-form-sub">
          Select your area of interest and share your preferred dates.
        </p>
      </div>

      {/* Quick-Select Topic Pills */}
      <div className="contact-topic-pills" role="group" aria-label="Inquiry topic">
        {topicOptions.map((topic) => (
          <button
            key={topic}
            type="button"
            onClick={() => setValues((prev) => ({ ...prev, inquiryType: topic }))}
            className={`contact-topic-pill${values.inquiryType === topic ? ' active' : ''}`}
          >
            {topic}
          </button>
        ))}
      </div>

      <div className="contact-form-grid">
        {/* Field 1: Name */}
        <div className="contact-field">
          <label className="contact-label" htmlFor="contact-name">Full Name *</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            aria-invalid={Boolean(errors.name)}
            placeholder="Your full name"
            value={values.name}
            onChange={handleChange}
            className="contact-input"
          />
          {errors.name && <span className="admin-field-error">{errors.name}</span>}
        </div>

        {/* Field 2: Email */}
        <div className="contact-field">
          <label className="contact-label" htmlFor="contact-email">Email Address *</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            aria-invalid={Boolean(errors.email)}
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange}
            className="contact-input"
          />
          {errors.email && <span className="admin-field-error">{errors.email}</span>}
        </div>

        {/* Field 3: Phone Number */}
        <div className="contact-field">
          <label className="contact-label" htmlFor="contact-phone">Phone / WhatsApp</label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            placeholder="+62 822 3088 7516"
            value={values.phone}
            onChange={handleChange}
            className="contact-input"
          />
        </div>

        {/* Field 4: Preferred Date */}
        <div className="contact-field">
          <label className="contact-label" htmlFor="contact-date">Preferred Dates</label>
          <input
            id="contact-date"
            name="preferredDate"
            type="text"
            placeholder="e.g. June 12 – July 12"
            value={values.preferredDate}
            onChange={handleChange}
            className="contact-input"
          />
        </div>

        {/* Field 5: Number of Travelers */}
        <div className="contact-field contact-field-full">
          <label className="contact-label" htmlFor="contact-travelers">Guests &amp; Preferred Area</label>
          <input
            id="contact-travelers"
            name="travelers"
            type="text"
            placeholder="e.g. 2 adults in Uluwatu or Canggu"
            value={values.travelers}
            onChange={handleChange}
            className="contact-input"
          />
        </div>

        {/* Field 6: Message / Special Requests */}
        <div className="contact-field contact-field-full">
          <label className="contact-label" htmlFor="contact-message">Message / Special Requests</label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            placeholder="Tell us about your ideal stay, villa requirements, airport transfers, or management goals..."
            value={values.message}
            onChange={handleChange}
            className="contact-textarea"
          />
        </div>

        {/* Unified Submit Action */}
        <div className="contact-field-full contact-submit-row">
          {status === 'err' && (
            <div className="contact-error-message" role="alert">
              <AlertCircle size={15} />
              <span>Could not submit inquiry. Please try again or email us directly.</span>
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            className="contact-submit-btn"
          >
            {status === 'sending' ? (
              <span className="contact-spinner">
                <Loader2 size={15} className="spinner-icon" /> Sending...
              </span>
            ) : (
              <>
                <span>Send Inquiry</span>
                <ArrowUpRight size={16} />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
