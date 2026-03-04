/**
 * FactOfDay.jsx
 * ─────────────────────────────────────────────────────────────
 * Highlighted "Fact of the Day" callout section.
 */

import { RevealOnScroll } from '@/components/ui/RevealOnScroll';

export function FactOfDay() {
  return (
    <section
      id="fact"
      aria-label="Fact of the Day"
      className="py-20 lg:py-28 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0a1628 0%, #0f2a40 100%)',
      }}
    >
      {/* Decorative glow orbs */}
      <div
        aria-hidden="true"
        className="absolute top-[-80px] right-[-80px] w-[350px] h-[350px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(56,189,248,.12), transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-[-60px] left-[-60px] w-[280px] h-[280px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(250,204,21,.08), transparent 70%)' }}
      />

      <div className="section-container relative z-10">
        <RevealOnScroll>
          <div
            className="max-w-3xl mx-auto text-center bg-white/[0.03] border border-accent/20
                       rounded-[1.75rem] p-10 lg:p-16 shadow-glow"
          >
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-5 py-1.5 mb-8
                         bg-yellow/10 border border-yellow/25 rounded-full
                         text-yellow text-xs font-bold tracking-widest uppercase"
            >
              ✨ Fact of the Day
            </div>

            {/* Quote */}
            <blockquote className="text-xl sm:text-2xl font-semibold text-white leading-relaxed mb-6">
              "The human brain generates about{' '}
              <mark className="bg-yellow/10 text-yellow px-1 rounded not-italic">
                23 watts of electrical power
              </mark>{' '}
              — enough to power a small LED light bulb. Yet it processes{' '}
              <mark className="bg-yellow/10 text-yellow px-1 rounded">
                11 million bits of information
              </mark>{' '}
              per second while you're completely unaware."
            </blockquote>

            {/* Source */}
            <p className="text-sm text-muted mb-8">
              Category:{' '}
              <span className="text-accent font-semibold">Psychology &amp; Neuroscience</span>
              &nbsp;·&nbsp; Source:{' '}
              <span className="text-accent font-semibold">Genius 7606 Research</span>
            </p>

            <a href="#videos" className="btn-primary">
              Watch Related Videos
            </a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
