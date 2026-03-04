/**
 * Categories.jsx
 * ─────────────────────────────────────────────────────────────
 * Six topic category cards with hover animations and
 * keyboard accessibility.
 */

import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { SectionLabel }   from '@/components/ui/SectionLabel';

const CATEGORIES = [
  { emoji: '🔬', name: 'Science Facts',     count: 38, color: '#38bdf8' },
  { emoji: '🏛️', name: 'History Facts',    count: 42, color: '#fb923c' },
  { emoji: '🚀', name: 'Space Facts',       count: 29, color: '#a78bfa' },
  { emoji: '🧠', name: 'Psychology Facts',  count: 31, color: '#34d399' },
  { emoji: '💻', name: 'Technology Facts',  count: 24, color: '#facc15' },
  { emoji: '📡', name: 'Trending News',     count: 36, color: '#f87171' },
];

export function Categories() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="py-20 lg:py-28 bg-bg"
    >
      <div className="section-container">

        {/* ── Header ──────────────────────────────────────── */}
        <RevealOnScroll>
          <SectionLabel>Explore Topics</SectionLabel>
          <h2 id="categories-heading" className="section-title mb-3">
            Browse by <span>Category</span>
          </h2>
          <p className="text-muted max-w-xl mb-10 lg:mb-14">
            Pick a topic that sparks your curiosity and dive into a world of bite-sized knowledge.
          </p>
        </RevealOnScroll>

        {/* ── Grid ──────────────────────────────────────── */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          role="list"
        >
          {CATEGORIES.map((cat, i) => (
            <RevealOnScroll key={cat.name} delay={i * 0.07}>
              <CategoryCard cat={cat} />
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Category Card ──────────────────────────────────────────── */

function CategoryCard({ cat }) {
  return (
    <a
      href="#videos"
      role="listitem"
      aria-label={`Browse ${cat.name}`}
      className="group flex flex-col gap-4 p-7 bg-surface border border-border rounded-2xl
                 cursor-pointer transition-all duration-300 focus-visible:outline-2
                 hover:-translate-y-1.5 hover:shadow-card hover:border-white/20"
      style={{ '--cat-color': cat.color }}
    >
      {/* Icon */}
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl
                   bg-white/5 border border-white/8
                   transition-all duration-300
                   group-hover:bg-white/10 group-hover:scale-110 group-hover:-rotate-3"
      >
        {cat.emoji}
      </div>

      {/* Text */}
      <div className="flex-1">
        <div
          className="text-base font-bold text-white mb-1 group-hover:text-[var(--cat-color)] transition-colors"
        >
          {cat.name}
        </div>
        <div className="text-xs text-muted">{cat.count} videos</div>
      </div>

      {/* Arrow */}
      <div
        className="w-8 h-8 rounded-full border border-border flex items-center justify-center
                   text-muted text-sm mt-auto self-start
                   transition-all duration-300
                   group-hover:bg-[var(--cat-color)] group-hover:border-[var(--cat-color)] group-hover:text-white"
        aria-hidden="true"
      >
        →
      </div>
    </a>
  );
}
