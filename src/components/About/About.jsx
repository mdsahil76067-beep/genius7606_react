/**
 * About.jsx
 * ─────────────────────────────────────────────────────────────
 * About section with channel description, highlights, and
 * live mini-stats from the YouTube hook.
 */

import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { SectionLabel }   from '@/components/ui/SectionLabel';
import { formatCount }    from '@/services/youtubeService';
import profileImg         from '@/assets/images/profile.jpg';

/**
 * @param {{ channel: object|null, loading: boolean }} props
 */
export function About({ channel, loading }) {
  const sub    = channel?.hiddenSubscriberCount ? null : channel?.subscriberCount;
  const videos = channel?.videoCount;
  const views  = channel?.viewCount;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 lg:py-28 bg-surface2"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ── Left: Text ─────────────────────────────────── */}
          <RevealOnScroll>
            <SectionLabel>Who We Are</SectionLabel>
            <h2 id="about-heading" className="section-title mb-6">
              About <span>Genius 7606</span>
            </h2>
            <p className="text-muted leading-relaxed mb-4">
              Genius 7606 is a fact-based YouTube channel dedicated to delivering short, engaging,
              and knowledge-packed videos. From science and history to psychology, space, and
              trending news, we simplify complex topics into quick, entertaining, and
              easy-to-understand content.
            </p>
            <p className="text-muted leading-relaxed mb-8">
              Our mission is simple: make learning exciting, accessible, and addictive. Every video
              is carefully researched and crafted for curious minds aged 15–35.
            </p>

            {/* Highlights */}
            <div className="flex flex-col gap-3" role="list" aria-label="Channel highlights">
              {HIGHLIGHTS.map((h) => (
                <div
                  key={h.title}
                  role="listitem"
                  className="flex items-start gap-4 p-4 bg-surface rounded-xl border-l-[3px] border-accent"
                >
                  <span className="text-xl mt-0.5" aria-hidden="true">{h.icon}</span>
                  <div>
                    <strong className="block text-sm font-bold text-white mb-0.5">{h.title}</strong>
                    <span className="text-xs text-muted">{h.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </RevealOnScroll>

          {/* ── Right: Visual ──────────────────────────────── */}
          <RevealOnScroll delay={0.15}>
            <div className="flex flex-col gap-5">

              {/* Profile image card */}
              <div
                className="relative aspect-[4/3] rounded-[1.5rem] border border-border overflow-hidden
                           bg-gradient-to-br from-[#1e3a5f] to-[#0f2040] shadow-card
                           flex flex-col items-center justify-center gap-4"
              >
                {/* Decorative glow */}
                <div
                  aria-hidden="true"
                  className="absolute top-[-40px] left-[-40px] w-48 h-48 rounded-full pointer-events-none"
                  style={{ background: 'radial-gradient(circle, rgba(56,189,248,.18), transparent 70%)' }}
                />
                <img
                  src={profileImg}
                  alt="Genius 7606 channel logo"
                  width={140}
                  height={140}
                  loading="lazy"
                  className="relative z-10 w-36 h-36 rounded-[18px] object-cover
                             border-[3px] border-accent/30 shadow-[0_8px_32px_rgba(56,189,248,.3)]"
                />
                <span className="relative z-10 text-sm font-semibold text-accent tracking-wide">
                  Genius 7606
                </span>
              </div>

              {/* Mini stats grid */}
              <div
                className="grid grid-cols-2 gap-3"
                aria-label="Channel statistics"
              >
                <MiniStat
                  value={loading ? null : (videos ? formatCount(videos) : null)}
                  label="Videos"
                  loading={loading}
                />
                <MiniStat
                  value={loading ? null : (sub ? formatCount(sub) : null)}
                  label="Subscribers"
                  loading={loading}
                />
                <MiniStat
                  value={loading ? null : (views ? formatCount(views) : null)}
                  label="Views"
                  loading={loading}
                />
                <MiniStat value="6" label="Categories" />
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}

/* ── Sub-components ─────────────────────────────────────────── */

const HIGHLIGHTS = [
  { icon: '🎯', title: 'Fact-First Approach',  desc: 'Every piece of content is thoroughly verified before publishing.' },
  { icon: '⚡', title: 'Short & Powerful',      desc: 'Under 6 minutes per video — maximum knowledge, minimum time.' },
  { icon: '🌍', title: 'Global Curiosity',      desc: 'Topics spanning science, history, psychology, tech, space & news.' },
];

function MiniStat({ value, label, loading }) {
  return (
    <div className="bg-surface border border-border rounded-xl p-4 text-center">
      <div className="text-2xl font-black text-accent mb-0.5">
        {loading ? (
          <span className="text-muted/50 text-base animate-pulse">⏳</span>
        ) : value ?? '–'}
      </div>
      <div className="text-xs text-muted">{label}</div>
    </div>
  );
}
