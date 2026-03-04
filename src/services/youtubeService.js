/**
 * youtubeService.js
 * ─────────────────────────────────────────────────────────────
 * Centralises all YouTube data fetching.
 * The browser always calls our Netlify serverless function at
 * /api/youtube — the real Google API key never touches the client.
 *
 * Endpoint:  GET /api/youtube
 * Response shape:
 *   {
 *     channel: {
 *       subscriberCount: string | null,
 *       videoCount:      string,
 *       viewCount:       string,
 *       hiddenSubscriberCount: boolean,
 *     },
 *     videos: Array<{
 *       id:          string,
 *       title:       string,
 *       description: string,
 *       publishedAt: string,   // ISO 8601
 *       thumbnail:   string,   // URL
 *       viewCount:   string,
 *       duration:    string,   // ISO 8601 duration e.g. "PT4M32S"
 *     }>
 *   }
 */

const FUNCTION_URL = '/api/youtube';

// ── Cache layer (in-memory, 5-minute TTL) ────────────────────
let _cache = null;
let _cacheAt = 0;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

/**
 * Fetch all YouTube data (channel stats + latest videos).
 * Returns cached data if still fresh.
 *
 * @returns {Promise<{ channel: object, videos: object[] }>}
 * @throws  {Error} if the request fails or the server returns an error
 */
export async function fetchYouTubeData() {
  // Return from cache if still valid
  if (_cache && Date.now() - _cacheAt < CACHE_TTL) {
    return _cache;
  }

  const controller = new AbortController();
  const timeoutId  = setTimeout(() => controller.abort(), 8000); // 8s timeout

  try {
    const response = await fetch(FUNCTION_URL, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      throw new Error(body.error || `HTTP ${response.status}`);
    }

    const data = await response.json();

    if (data.error) {
      throw new Error(data.error);
    }

    // Validate shape
    if (!data.channel || !Array.isArray(data.videos)) {
      throw new Error('Unexpected response shape from /api/youtube');
    }

    // Store in cache
    _cache   = data;
    _cacheAt = Date.now();

    return data;
  } catch (err) {
    clearTimeout(timeoutId);
    if (err.name === 'AbortError') {
      throw new Error('YouTube data request timed out. Please try again.');
    }
    throw err;
  }
}

// ── Formatters (pure functions — no side-effects) ────────────

/**
 * Format a raw number string into a human-readable abbreviation.
 * e.g. 1234567 → "1.2M"
 * @param {string|number} n
 * @returns {string}
 */
export function formatCount(n) {
  const num = parseInt(n, 10);
  if (isNaN(num)) return '–';
  if (num >= 1e9) return (num / 1e9).toFixed(1).replace(/\.0$/, '') + 'B';
  if (num >= 1e6) return (num / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
  if (num >= 1e3) return (num / 1e3).toFixed(1).replace(/\.0$/, '') + 'K';
  return num.toLocaleString();
}

/**
 * Convert an ISO 8601 timestamp to a relative "time ago" string.
 * @param {string} iso - ISO 8601 date string
 * @returns {string}
 */
export function timeAgo(iso) {
  const seconds = (Date.now() - new Date(iso).getTime()) / 1000;
  if (seconds < 3600)    return `${Math.floor(seconds / 60)} min ago`;
  if (seconds < 86400)   return `${Math.floor(seconds / 3600)} hr ago`;
  if (seconds < 604800)  return `${Math.floor(seconds / 86400)} days ago`;
  if (seconds < 2592000) return `${Math.floor(seconds / 604800)} weeks ago`;
  return `${Math.floor(seconds / 2592000)} months ago`;
}

/**
 * Parse an ISO 8601 duration string into a MM:SS display string.
 * e.g. "PT4M32S" → "4:32"
 * @param {string} iso
 * @returns {string}
 */
export function parseDuration(iso) {
  if (!iso) return '';
  const match = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!match) return '';
  const h = parseInt(match[1] || 0, 10);
  const m = parseInt(match[2] || 0, 10);
  const s = parseInt(match[3] || 0, 10);
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  return `${m}:${String(s).padStart(2, '0')}`;
}
