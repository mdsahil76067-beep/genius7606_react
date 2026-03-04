/**
 * Newsletter.jsx
 * ─────────────────────────────────────────────────────────────
 * Email newsletter sign-up using Netlify Forms.
 * Submits via fetch (no page reload) for a smooth UX.
 */

import { useState } from 'react';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

export function Newsletter() {
  const [email,   setEmail]   = useState('');
  const [status,  setStatus]  = useState('idle'); // idle | loading | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const body = new URLSearchParams({ 'form-name': 'newsletter', email });
      await fetch('/', {
        method:  'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body:    body.toString(),
      });
      setStatus('success');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="py-20 lg:py-28 border-t border-b border-border"
      style={{ background: 'linear-gradient(135deg, #0f172a 0%, #0a1f36 100%)' }}
    >
      <div className="section-container">
        <RevealOnScroll>
          <div className="flex flex-col items-center text-center gap-6 max-w-xl mx-auto">

            {/* Icon */}
            <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/20
                            flex items-center justify-center text-3xl" aria-hidden="true">
              📩
            </div>

            <SectionLabelInline>Stay Updated</SectionLabelInline>

            <h2 id="newsletter-heading" className="section-title">
              Never Miss a <span>Fact</span>
            </h2>

            <p className="text-muted text-sm leading-relaxed">
              Join thousands of curious minds. Get our weekly digest of the most mind-blowing
              facts delivered straight to your inbox.
            </p>

            {/* Netlify form */}
            <form
              name="newsletter"
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 w-full"
              aria-label="Newsletter signup form"
            >
              {/* Netlify hidden fields */}
              <input type="hidden" name="form-name" value="newsletter" />
              <input type="hidden" name="bot-field" />

              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                required
                disabled={status === 'loading' || status === 'success'}
                className="flex-1 px-5 py-3 bg-surface border border-border rounded-full
                           text-sm text-white placeholder:text-muted
                           focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20
                           disabled:opacity-60 transition-all"
              />
              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="btn-primary shrink-0 disabled:opacity-60"
                aria-label="Subscribe to newsletter"
              >
                {status === 'loading' ? 'Subscribing...' :
                 status === 'success' ? '✓ Subscribed!' :
                 'Subscribe Free'}
              </button>
            </form>

            {/* Status messages */}
            {status === 'success' && (
              <p className="text-success text-sm font-medium" role="alert">
                🎉 You're in! Watch your inbox for the first edition.
              </p>
            )}
            {status === 'error' && (
              <p className="text-danger text-sm" role="alert">
                Something went wrong. Please try again.
              </p>
            )}

            <p className="text-xs text-muted">
              No spam. Unsubscribe anytime. 🔒 Your privacy is protected.
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

/** Inline label variant (without the ::before line) */
function SectionLabelInline({ children }) {
  return (
    <p className="text-xs font-semibold tracking-widest uppercase text-accent">
      {children}
    </p>
  );
}
