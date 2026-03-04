/**
 * Home.jsx
 * ─────────────────────────────────────────────────────────────
 * The single page of the app. Composes all sections and passes
 * the shared YouTube data down to components that need it.
 *
 * YouTube data is fetched once here (in the custom hook) and
 * passed as props — avoids duplicate API calls.
 */

import { Suspense, lazy } from 'react';
import { useYouTubeData } from '@/hooks/useYouTubeData';

// Eagerly loaded (above the fold)
import { Hero }      from '@/components/Hero/Hero';
import { VideoGrid } from '@/components/Videos/VideoGrid';

// Lazily loaded (below the fold — smaller initial bundle)
const Categories  = lazy(() => import('@/components/Categories/Categories').then(m => ({ default: m.Categories })));
const FactOfDay   = lazy(() => import('@/components/Fact/FactOfDay').then(m => ({ default: m.FactOfDay })));
const About       = lazy(() => import('@/components/About/About').then(m => ({ default: m.About })));
const Newsletter  = lazy(() => import('@/components/Newsletter/Newsletter').then(m => ({ default: m.Newsletter })));
const ContactForm = lazy(() => import('@/components/Contact/ContactForm').then(m => ({ default: m.ContactForm })));

/** Generic section loading fallback */
function SectionFallback() {
  return (
    <div className="py-24 flex justify-center items-center" aria-hidden="true">
      <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export function Home() {
  const { channel, videos, loading, error, retry } = useYouTubeData();

  return (
    <main id="main-content">
      {/* ── Above the fold ─────────────────────────────── */}
      <Hero channel={channel} loading={loading} />

      <VideoGrid videos={videos} loading={loading} error={error} retry={retry} />

      {/* ── Lazy sections ──────────────────────────────── */}
      <Suspense fallback={<SectionFallback />}>
        <Categories />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <FactOfDay />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <About channel={channel} loading={loading} />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <Newsletter />
      </Suspense>

      <Suspense fallback={<SectionFallback />}>
        <ContactForm />
      </Suspense>
    </main>
  );
}
