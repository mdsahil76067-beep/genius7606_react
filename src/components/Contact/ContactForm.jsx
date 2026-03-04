/**
 * ContactForm.jsx
 * ─────────────────────────────────────────────────────────────
 * Contact section with:
 *  - Contact info sidebar
 *  - Netlify-powered form (emails go to mdsahil76067@gmail.com)
 *  - Controlled inputs with React state
 *  - Loading / success / error feedback
 */

import { useState } from 'react';
import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { SectionLabel }   from '@/components/ui/SectionLabel';

const INITIAL = { name: '', email: '', subject: '', message: '' };

export function ContactForm() {
  const [fields, setFields] = useState(INITIAL);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const body = new URLSearchParams({ 'form-name': 'contact', ...fields });
      await fetch('/', {
        method:  'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body:    body.toString(),
      });
      setStatus('success');
      setFields(INITIAL);
    } catch {
      setStatus('error');
    }
  };

  const inputClass = `
    w-full px-4 py-3 bg-surface border border-border rounded-xl
    text-sm text-white placeholder:text-muted
    focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20
    transition-all duration-200 disabled:opacity-60
  `;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 lg:py-28 bg-bg"
    >
      <div className="section-container">

        {/* ── Header ──────────────────────────────────────── */}
        <RevealOnScroll className="text-center mb-12 lg:mb-16">
          <SectionLabel>Get In Touch</SectionLabel>
          <h2 id="contact-heading" className="section-title mb-3">
            Let's <span>Connect</span>
          </h2>
          <p className="text-muted max-w-md mx-auto text-sm">
            Have a question, collaboration idea, or just want to say hello? We'd love to hear
            from you.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16">

          {/* ── Info sidebar ──────────────────────────────── */}
          <RevealOnScroll>
            <div className="flex flex-col gap-4" role="list" aria-label="Contact information">
              {CONTACT_ITEMS.map((item) => (
                <div
                  key={item.label}
                  role="listitem"
                  className="flex items-start gap-4 p-5 bg-surface border border-border rounded-2xl"
                >
                  <div
                    className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center
                               text-lg shrink-0"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </div>
                  <div>
                    <strong className="block text-sm font-bold text-white mb-0.5">
                      {item.label}
                    </strong>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        className="text-xs text-accent hover:text-accent-hover transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-xs text-muted">{item.value}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </RevealOnScroll>

          {/* ── Form ──────────────────────────────────────── */}
          <RevealOnScroll delay={0.1}>
            {/*
              data-netlify="true" — Netlify detects & processes this form.
              Submissions are sent to the email configured in Netlify Forms
              notifications (mdsahil76067@gmail.com).
            */}
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              data-netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="flex flex-col gap-5"
              aria-label="Contact form"
            >
              {/* Netlify hidden fields */}
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>Don't fill this out: <input name="bot-field" /></label>
              </p>

              {/* Name + Email row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <FormGroup label="Your Name" htmlFor="cn">
                  <input
                    id="cn" name="name" type="text"
                    value={fields.name} onChange={handleChange}
                    placeholder="John Doe" required
                    disabled={status === 'loading' || status === 'success'}
                    className={inputClass}
                    autoComplete="name"
                  />
                </FormGroup>
                <FormGroup label="Email Address" htmlFor="ce">
                  <input
                    id="ce" name="email" type="email"
                    value={fields.email} onChange={handleChange}
                    placeholder="john@email.com" required
                    disabled={status === 'loading' || status === 'success'}
                    className={inputClass}
                    autoComplete="email"
                  />
                </FormGroup>
              </div>

              {/* Subject */}
              <FormGroup label="Subject" htmlFor="cs">
                <input
                  id="cs" name="subject" type="text"
                  value={fields.subject} onChange={handleChange}
                  placeholder="e.g. Collaboration Inquiry"
                  disabled={status === 'loading' || status === 'success'}
                  className={inputClass}
                />
              </FormGroup>

              {/* Message */}
              <FormGroup label="Your Message" htmlFor="cm">
                <textarea
                  id="cm" name="message"
                  value={fields.message} onChange={handleChange}
                  placeholder="Write your message here..."
                  required rows={5}
                  disabled={status === 'loading' || status === 'success'}
                  className={`${inputClass} resize-y min-h-[130px]`}
                />
              </FormGroup>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="btn-primary self-start disabled:opacity-60"
                aria-label="Send message"
              >
                {status === 'loading' ? 'Sending...' :
                 status === 'success' ? '✓ Message Sent!' :
                 'Send Message →'}
              </button>

              {/* Status messages */}
              {status === 'success' && (
                <p className="text-success text-sm font-medium" role="alert">
                  ✅ Thanks! We'll reply within 24–48 hours.
                </p>
              )}
              {status === 'error' && (
                <p className="text-danger text-sm" role="alert">
                  ⚠️ Something went wrong. Please email us directly at{' '}
                  <a href="mailto:mdsahil76067@gmail.com" className="underline text-accent">
                    mdsahil76067@gmail.com
                  </a>
                </p>
              )}
            </form>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

/* ── Sub-components ─────────────────────────────────────────── */

function FormGroup({ label, htmlFor, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-xs font-semibold text-white/80">
        {label}
      </label>
      {children}
    </div>
  );
}

const CONTACT_ITEMS = [
  {
    icon: '📧', label: 'Email Us',
    href: 'mailto:mdsahil76067@gmail.com', value: 'mdsahil76067@gmail.com',
  },
  {
    icon: '▶️', label: 'YouTube Channel',
    href: 'https://www.youtube.com/@genius_7606', value: 'youtube.com/@genius_7606',
    external: true,
  },
  {
    icon: '📸', label: 'Instagram',
    href: 'https://instagram.com/invites/contact/?igsh=1rdr2jq4dkk3v&utm_content=nrk9wy0',
    value: 'Follow on Instagram', external: true,
  },
  {
    icon: '⏱️', label: 'Response Time',
    value: 'Usually within 24–48 hours',
  },
];
