'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Send, X } from 'lucide-react';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';

export default function PropertyWhatsAppNotification({ title = 'this property', slug = '' }) {
  const [mounted, setMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (typeof window === 'undefined') return;

    // Check if dismissed in this session
    try {
      const dismissedKey = `bl_wa_popup_${slug || 'property'}`;
      if (sessionStorage.getItem(dismissedKey) === 'true') {
        setIsDismissed(true);
        return;
      }
    } catch (e) {}

    // Auto-trigger after 10 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 10000);

    return () => clearTimeout(timer);
  }, [slug]);

  const handleDismiss = (e) => {
    e.stopPropagation();
    e.preventDefault();
    setIsVisible(false);
    setIsDismissed(true);
    try {
      sessionStorage.setItem(`bl_wa_popup_${slug || 'property'}`, 'true');
    } catch (e) {}
  };

  if (!mounted || !isVisible || isDismissed) return null;

  const prefilledMessage = encodeURIComponent(
    `Hello Bali Luxe Concierge, I'm interested about ${title}. Could you please provide more details and availability?`
  );
  const waUrl = `https://wa.me/6282230887516?text=${prefilledMessage}`;

  return createPortal(
    <aside
      className="ios-wa-notification"
      role="status"
      aria-live="polite"
      aria-label="WhatsApp enquiry prompt"
    >
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="ios-wa-card-link"
        title={`Chat with concierge about ${title}`}
      >
        {/* iOS Notification Top Header */}
        <div className="ios-wa-header">
          <div className="ios-wa-app-badge">
            <div className="ios-wa-icon-box">
              <WhatsAppIcon size={18} color="#25D366" />
            </div>
            <span className="ios-wa-app-name">WHATSAPP</span>
          </div>

          <div className="ios-wa-meta">
            <span className="ios-wa-time">now</span>
            <button
              type="button"
              className="ios-wa-close-btn"
              onClick={handleDismiss}
              aria-label="Dismiss notification"
              title="Close"
            >
              <X size={13} />
            </button>
          </div>
        </div>

        {/* iOS Notification Content Body */}
        <div className="ios-wa-content">
          <div className="ios-wa-text-col">
            <div className="ios-wa-title">
              Interested about this property?
            </div>
            <div className="ios-wa-sub">
              Chat with our Bali Luxe concierge team
            </div>
          </div>

          {/* Send Icon Action */}
          <div className="ios-wa-send-btn" aria-hidden="true">
            <Send size={15} />
          </div>
        </div>
      </a>
    </aside>,
    document.body
  );
}
