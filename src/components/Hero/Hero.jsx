/**
 * Hero.jsx
 * ─────────────────────────────────────────────────────────────
 * Full-viewport hero with:
 *  - Animated gradient orbs
 *  - Dot-grid pattern
 *  - Staggered Framer Motion entrance
 *  - Live channel stats from YouTube hook
 */

import { motion } from 'framer-motion';
import { formatCount } from '@/services/youtubeService';

const YT_CHANNEL   = 'https://www.youtube.com/@genius_7606';
const YT_SUBSCRIBE = `${YT_CHANNEL}?sub_confirmation=1`;

/** Stagger container for entrance animation */
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const item = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } },
};

/**
 * @param {{ channel: object|null, loading: boolean }} props
 */
export function Hero({ channel, loading }) {
  const sub    = channel?.hiddenSubscriberCount ? null : channel?.subscriberCount;
  const videos = channel?.videoCount;
  const views  = channel?.viewCount;

  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative min-h-screen flex items-center pt-[70px] overflow-hidden"
    >
      {/* ── Backgrounds ───────────────────────────────────── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 60% 40%, rgba(56,189,248,.10) 0%, transparent 65%),
            radial-gradient(ellipse 50% 40% at 20% 80%, rgba(250,204,21,.06) 0%, transparent 60%),
            linear-gradient(160deg, #0f172a 0%, #0a1628 50%, #0f1f38 100%)
          `,
        }}
      />
      <div aria-hidden="true" className="absolute inset-0 z-0 hero-grid-bg" />

      {/* Animated orbs */}
      <div
        aria-hidden="true"
        className="absolute top-[-100px] right-[-60px] w-[420px] h-[420px] rounded-full z-0 animate-orbFloat"
        style={{ background: 'rgba(56,189,248,.10)', filter: 'blur(72px)' }}
      />
      <div
        aria-hidden="true"
        className="absolute bottom-20 left-[5%] w-[280px] h-[280px] rounded-full z-0 animate-orb-slow"
        style={{ background: 'rgba(250,204,21,.07)', filter: 'blur(72px)', animationDelay: '3s' }}
      />

      {/* ── Content ───────────────────────────────────────── */}
      <div className="section-container relative z-10 py-20">
        <motion.div
          className="max-w-[700px]"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
                             bg-accent/10 border border-accent/25
                             text-xs font-semibold tracking-wider text-accent mb-6">
              <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" aria-hidden="true" />
              New Videos Every Week
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl lg:text-[4.2rem] font-black leading-[1.08] tracking-tight mb-5"
          >
            Smart{' '}
            <span className="text-accent">Facts.</span>
            <br />
            Fast{' '}
            <span className="text-yellow">Knowledge.</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={item}
            className="text-lg text-muted max-w-[520px] leading-relaxed mb-9"
          >
            Hi 👋 Welcome to <strong className="text-white">Genius 7606</strong>. We deliver the
            most interesting, mind-blowing facts, news, and short informational videos — built for
            curious minds like yours.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={item} className="flex flex-wrap gap-4">
            <a href="#videos" className="btn-primary">
              <PlayIcon />
              Watch Latest Videos
            </a>
            <a
              href={YT_SUBSCRIBE}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-yellow"
            >
              <YoutubeIcon />
              Subscribe on YouTube
            </a>
          </motion.div>

          {/* ── Stats bar ─────────────────────────────────── */}
          <motion.div
            variants={item}
            className="flex flex-wrap gap-8 mt-14 pt-10 border-t border-border"
            aria-label="Channel statistics"
          >
            <StatItem
              value={loading ? null : (sub ? formatCount(sub) : null)}
              label="Subscribers"
              loading={loading}
            />
            <StatItem
              value={loading ? null : (videos ? formatCount(videos) : null)}
              label="Videos Published"
              loading={loading}
            />
            <StatItem
              value={loading ? null : (views ? formatCount(views) : null)}
              label="Total Views"
              loading={loading}
            />
            <StatItem value="6" label="Topic Categories" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ── Sub-components ─────────────────────────────────────────── */

function StatItem({ value, label, loading }) {
  return (
    <div className="flex flex-col">
      <span className="text-[1.85rem] font-black text-white leading-none">
        {loading ? (
          <span className="text-muted/50 text-xl animate-pulse">⏳</span>
        ) : value ?? (
          <span className="text-muted text-xl">–</span>
        )}
      </span>
      <span className="text-xs text-muted mt-1 font-medium">{label}</span>
    </div>
  );
}

function PlayIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M10 15l5.19-3L10 9v6zm11.56-7.83c.13.47.22 1.1.28 1.9.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83-.25.9-.83 1.48-1.73 1.73-.47.13-1.33.22-2.65.28-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44-.9-.25-1.48-.83-1.73-1.73-.13-.47-.22-1.1-.28-1.9C2.07 14.13 2 13.44 2 12.84L2 12c0-2.19.16-3.8.44-4.83.25-.9.83-1.48 1.73-1.73.47-.13 1.33-.22 2.65-.28 1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44.9.25 1.48.83 1.73 1.73z" />
    </svg>
  );
}
