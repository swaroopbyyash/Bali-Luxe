'use client';

import { useState, useEffect } from 'react';
import Image from '@/components/OptimizedImage';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import * as Accordion from '@radix-ui/react-accordion';
import { ArrowLeft, ArrowRight, CheckCircle2, Plus } from 'lucide-react';
import CustomerReviewsSection from '@/components/CustomerReviewsSection';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';

export function TestimonialSlider() {
  return <CustomerReviewsSection />;
}

export function WhyChooseAccordion() {
  const items = [
    {
      value: '0',
      title: 'OPERATIONAL EXCELLENCE',
      desc: 'From daily operations to maintenance, staffing, and guest coordination, every detail is managed with discipline and clarity — quietly, behind the scenes.',
    },
    {
      value: '1',
      title: 'OWNER - ALIGNED APPROACH',
      desc: 'We treat your villa like our own investment. Transparent financial reporting, owner-first scheduling, and maximum asset longevity.',
    },
    {
      value: '2',
      title: 'TRUSTED LOCAL TEAMS',
      desc: 'Dedicated on-island supervisors, licensed hospitality professionals, and vetted contractor networks operating with absolute accountability.',
    },
  ];

  return (
    <Accordion.Root
      type="single"
      collapsible
      defaultValue="0"
      className="why-choose-accordion"
    >
      {items.map((item) => (
        <Accordion.Item key={item.value} value={item.value} className="why-accordion-card">
          <Accordion.Header className="why-accordion-header">
            <Accordion.Trigger className="why-accordion-trigger">
              <span className="why-accordion-title">{item.title}</span>
              <Plus size={16} className="why-accordion-icon" aria-hidden="true" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="why-accordion-content">
            <p className="why-accordion-desc">{item.desc}</p>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

export function HomeQuickContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Villa Management',
  });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          notes: `Service Requested: ${formData.service} (Via Home Quick Contact)`,
        }),
      });
      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', service: 'Villa Management' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="quick-contact-form-wrap">
      <h3 className="quick-form-heading">We just need few details</h3>

      {status === 'success' ? (
        <div className="quick-contact-success">
          <CheckCircle2 size={32} color="#0f1218" />
          <h4>Enquiry Received</h4>
          <p>Thank you. Our private concierge team will respond within 24 hours with full details.</p>
          <button
            type="button"
            className="home-btn-teal"
            onClick={() => setStatus('idle')}
            style={{ marginTop: '16px' }}
          >
            Send Another Enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="quick-contact-fields">
          <div className="quick-field-group">
            <label className="quick-label">Full Name *</label>
            <input
              type="text"
              required
              placeholder="How should we address ..."
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="quick-input"
            />
          </div>

          <div className="quick-field-group">
            <label className="quick-label">Email Address</label>
            <input
              type="email"
              required
              placeholder="Where can we reach you?"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="quick-input"
            />
          </div>

          <div className="quick-field-group">
            <label className="quick-label">Phone / WhatsApp</label>
            <input
              type="tel"
              placeholder="Where we can connect in..."
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="quick-input"
            />
          </div>

          <div className="quick-field-group">
            <label className="quick-label">What can we help you with?</label>
            <select
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              className="quick-select"
            >
              <option value="Villa Management">Villa Management</option>
              <option value="Villa Rentals">Villa Rentals</option>
              <option value="Real Estate Sales">Real Estate Sales</option>
              <option value="Land / Development">Land / Development</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="quick-submit-btn"
          >
            {status === 'sending' ? 'SENDING...' : 'SEND MESSAGE'}
          </button>
        </form>
      )}

      <div className="quick-connect-instant">
        <span className="instant-label">WANT TO CONNECT INSTANTLY</span>
        <a
          href="https://wa.me/6282230887516?text=Hello%20Bali%20Luxe%20Concierge"
          target="_blank"
          rel="noopener noreferrer"
          className="instant-wa-link"
        >
          <WhatsAppIcon size={16} color="currentColor" />
          <span>CHAT ON WHATSAPP</span>
        </a>
      </div>
    </div>
  );
}
