/**
 * VideoCard.jsx
 * ─────────────────────────────────────────────────────────────
 * Displays a single YouTube video with:
 *  - Lazy-loaded thumbnail (loading="lazy")
 *  - Animated play button overlay on hover
 *  - Duration badge
 *  - View count + relative time
 */

import { formatCount, timeAgo, parseDuration } from '@/services/youtubeService';

// Fallback gradient backgrounds when no thumbnail is available
const FALLBACK_GRADIENTS = [
  'from-[#0f3460] to-[#16213e]',
  'from-[#1a0533] to-[#2d0a5e]',
  'from-[#0a2a1a] to-[#0f4a2e]',
  'from-[#1a1500] to-[#3d3200]',
  'from-[#1a0a00] to-[#3d1e00]',
  'from-[#001a2c] to-[#003a60]',
];
const FALLBACK_EMOJIS = ['🚀', '🧠', '🏛️', '🤖', '🔬', '📡'];

/**
 * @param {{ video: object, index: number }} props
 */
export function VideoCard({ video, index }) {
  const url      = video.id ? `https://www.youtube.com/watch?v=${video.id}` : 'https://www.youtube.com/@genius_7606';
  const gradient = FALLBACK_GRADIENTS[index % FALLBACK_GRADIENTS.length];
  const emoji    = FALLBACK_EMOJIS[index % FALLBACK_EMOJIS.length];
  const duration = parseDuration(video.duration);

  return (
    <article
      className="card group cursor-pointer"
      aria-label={video.title}
    >
      {/* ── Thumbnail ─────────────────────────────────────── */}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative aspect-video overflow-hidden"
        tabIndex={-1}
        aria-hidden="true"
      >
        {video.thumbnail ? (
          <img
            src={video.thumbnail}
            alt={video.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center text-5xl`}>
            {emoji}
          </div>
        )}

        {/* Play overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-all duration-300">
          <div className="w-14 h-14 rounded-full bg-accent/90 flex items-center justify-center
                          opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100
                          transition-all duration-300 shadow-glow-lg">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="white" className="ml-1" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* Duration badge */}
        {duration && (
          <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[11px] font-semibold px-2 py-0.5 rounded">
            {duration}
          </span>
        )}
      </a>

      {/* ── Body ──────────────────────────────────────────── */}
      <div className="p-5">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="block focus-visible:outline-accent rounded"
        >
          <h3 className="font-bold text-[0.95rem] text-white leading-snug mb-2
                         line-clamp-2 group-hover:text-accent transition-colors duration-200">
            {video.title}
          </h3>
        </a>

        {video.description && (
          <p className="text-muted text-xs leading-relaxed mb-3 line-clamp-2">
            {video.description}
          </p>
        )}

        {/* Meta row */}
        <div className="flex items-center gap-3 text-[11px] text-muted">
          {video.viewCount && (
            <span className="flex items-center gap-1">
              <EyeIcon />
              {formatCount(video.viewCount)} views
            </span>
          )}
          {video.publishedAt && (
            <span>{timeAgo(video.publishedAt)}</span>
          )}
        </div>
      </div>
    </article>
  );
}

function EyeIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
    </svg>
  );
}
