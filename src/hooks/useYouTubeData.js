/**
 * useYouTubeData.js
 * ─────────────────────────────────────────────────────────────
 * Custom hook that fetches channel stats + videos from our
 * Netlify serverless proxy. Provides:
 *   - loading / error / data states
 *   - retry capability
 *   - automatic retry on focus (tab becomes visible again)
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchYouTubeData } from '@/services/youtubeService';

/**
 * @returns {{
 *   channel: object|null,
 *   videos:  object[],
 *   loading: boolean,
 *   error:   string|null,
 *   retry:   () => void,
 * }}
 */
export function useYouTubeData() {
  const [channel, setChannel] = useState(null);
  const [videos,  setVideos]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  // Prevent state updates if the component unmounts mid-fetch
  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  const load = useCallback(async () => {
    if (!mountedRef.current) return;
    setLoading(true);
    setError(null);

    try {
      const data = await fetchYouTubeData();
      if (!mountedRef.current) return;
      setChannel(data.channel);
      setVideos(data.videos ?? []);
    } catch (err) {
      if (!mountedRef.current) return;
      // Surface a friendly message — raw errors may leak internals
      setError(err.message || 'Failed to load YouTube data.');
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  }, []);

  // Initial fetch
  useEffect(() => {
    load();
  }, [load]);

  // Re-fetch when the tab regains focus (so data stays fresh)
  useEffect(() => {
    const handleFocus = () => {
      if (document.visibilityState === 'visible') load();
    };
    document.addEventListener('visibilitychange', handleFocus);
    return () => document.removeEventListener('visibilitychange', handleFocus);
  }, [load]);

  return { channel, videos, loading, error, retry: load };
}
