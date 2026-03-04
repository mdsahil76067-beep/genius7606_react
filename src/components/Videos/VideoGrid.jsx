/**
 * VideoGrid.jsx
 * ─────────────────────────────────────────────────────────────
 * Renders the video grid section with full state handling:
 *  - Skeleton loaders while fetching
 *  - Error state with retry button
 *  - Fallback cards if API unavailable
 *  - Real video cards when data loads
 */

import { RevealOnScroll } from '@/components/ui/RevealOnScroll';
import { SkeletonCard }   from '@/components/ui/SkeletonCard';
import { SectionLabel }   from '@/components/ui/SectionLabel';
import { VideoCard }      from './VideoCard';

// Static fallback data shown when API is unavailable
const FALLBACK_VIDEOS = [
  { id: '', title: '10 Mind-Blowing Space Facts You Never Knew',           description: 'From black holes to neutron stars — these facts will leave you speechless.',    thumbnail: '', viewCount: '', publishedAt: '', duration: '' },
  { id: '', title: 'The Psychology of Influence: How Your Mind Is Shaped', description: 'Discover the hidden forces that shape your everyday decisions.',                thumbnail: '', viewCount: '', publishedAt: '', duration: '' },
  { id: '', title: '5 Ancient History Secrets Hidden For Centuries',       description: 'These buried truths about ancient civilizations are finally revealed.',          thumbnail: '', viewCount: '', publishedAt: '', duration: '' },
  { id: '', title: 'AI Revolution: 8 Facts That Will Change Your View',    description: 'Artificial intelligence is evolving faster than ever — here\'s what you need to know.', thumbnail: '', viewCount: '', publishedAt: '', duration: '' },
  { id: '', title: '7 Weird Science Facts That Sound Totally Made Up',     description: 'Nature is stranger than fiction. These facts will blow your mind.',             thumbnail: '', viewCount: '', publishedAt: '', duration: '' },
  { id: '', title: 'Top 5 Trending World News Stories Explained Simply',   description: 'We break down the biggest global stories in plain, easy-to-understand language.', thumbnail: '', viewCount: '', publishedAt: '', duration: '' },
];

/**
 * @param {{
 *   videos:  object[],
 *   loading: boolean,
 *   error:   string|null,
 *   retry:   () => void,
 * }} props
 */
export function VideoGrid({ videos, loading, error, retry }) {
  const displayVideos = videos.length > 0 ? videos : FALLBACK_VIDEOS;
  const isFallback    = !loading && videos.length === 0;

  return (
    <section
      id="videos"
      aria-labelledby="videos-heading"
      className="py-20 lg:py-28 bg-surface2"
    >
      <div className="section-container">

        {/* ── Header ──────────────────────────────────────── */}
        <RevealOnScroll>
          <SectionLabel>Latest Uploads</SectionLabel>
          <h2 id="videos-heading" className="section-title mb-3">
            Fresh <span>Videos</span> For You
          </h2>
          <p className="text-muted max-w-xl mb-10 lg:mb-14">
            Explore our newest fact-packed videos — short, sharp, and designed to expand your
            mind in minutes.
          </p>
        </RevealOnScroll>

        {/* ── Fallback notice ───────────────────────────── */}
        {isFallback && !error && (
          <div className="mb-8 p-4 rounded-xl bg-yellow/10 border border-yellow/25 flex gap-3 text-sm text-yellow-dim">
            <span aria-hidden="true">⚙️</span>
            <span>
              <strong className="text-yellow">Live videos unavailable.</strong> To display real
              YouTube videos, deploy to Netlify with the <code className="bg-black/30 px-1.5 py-0.5 rounded text-accent font-mono text-xs">YOUTUBE_API_KEY</code> environment variable set.
            </span>
          </div>
        )}

        {/* ── Error state ───────────────────────────────── */}
        {error && (
          <div className="mb-8 p-5 rounded-xl bg-danger/10 border border-danger/25 flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div>
              <p className="text-danger font-semibold mb-1">⚠️ Could not load YouTube data</p>
              <p className="text-muted text-sm">{error}</p>
            </div>
            <button
              onClick={retry}
              className="btn-outline shrink-0 text-sm py-2 px-5"
              aria-label="Retry loading YouTube videos"
            >
              Retry
            </button>
          </div>
        )}

        {/* ── Grid ──────────────────────────────────────── */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          role="list"
          aria-label="Latest videos"
          aria-busy={loading}
        >
          {loading
            ? Array.from({ length: 6 }).map((_, i) => (
                <div key={i} role="listitem">
                  <SkeletonCard />
                </div>
              ))
            : displayVideos.map((video, i) => (
                <RevealOnScroll key={video.id || i} delay={i * 0.06} className="h-full">
                  <div role="listitem" className="h-full">
                    <VideoCard video={video} index={i} />
                  </div>
                </RevealOnScroll>
              ))
          }
        </div>

        {/* ── View all CTA ──────────────────────────────── */}
        <RevealOnScroll className="mt-12 text-center">
          <a
            href="https://www.youtube.com/@genius_7606"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
          >
            View All Videos on YouTube →
          </a>
        </RevealOnScroll>
      </div>
    </section>
  );
}
