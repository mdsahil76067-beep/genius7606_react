// ============================================================
//  Netlify Serverless Function: YouTube Data API Proxy
//  -------------------------------------------------------
//  Keeps your YouTube API key secret on the server.
//  The browser calls /.netlify/functions/youtube?type=...
//  This function calls YouTube on your behalf and returns data.
//
//  ENV VARIABLE REQUIRED (set in Netlify dashboard):
//    Key:   YOUTUBE_API_KEY
//    Value: your actual YouTube Data API v3 key
// ============================================================

const CHANNEL_ID = 'UCCSwRFJp8wdnHFMi6sCfP2g'; // Genius 7606
const BASE_URL   = 'https://www.googleapis.com/youtube/v3';

exports.handler = async function (event) {
  const API_KEY = process.env.YOUTUBE_API_KEY;

  // ── CORS headers (allow your Netlify domain) ──────────────
  const headers = {
    'Access-Control-Allow-Origin':  '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Content-Type': 'application/json',
  };

  // ── Preflight ─────────────────────────────────────────────
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  // ── Guard: API key missing ────────────────────────────────
  if (!API_KEY) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'YOUTUBE_API_KEY environment variable is not set.' }),
    };
  }

  const type = event.queryStringParameters?.type || 'all';

  try {
    // ── 1. Fetch channel stats + uploads playlist ID ──────
    const chanRes = await fetch(
      `${BASE_URL}/channels?part=statistics,contentDetails&id=${CHANNEL_ID}&key=${API_KEY}`
    );
    const chanData = await chanRes.json();

    if (chanData.error) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ error: chanData.error.message }),
      };
    }

    const channel   = chanData.items?.[0];
    const stats     = channel?.statistics || {};
    const uploadsId = channel?.contentDetails?.relatedPlaylists?.uploads || '';

    // ── 2. Fetch latest 6 videos ───────────────────────────
    let videos = [];

    if (uploadsId) {
      const playRes = await fetch(
        `${BASE_URL}/playlistItems?part=snippet&playlistId=${uploadsId}&maxResults=6&key=${API_KEY}`
      );
      const playData = await playRes.json();
      const items    = playData.items || [];

      if (items.length > 0) {
        // Get view counts per video
        const videoIds = items
          .map(i => i.snippet?.resourceId?.videoId)
          .filter(Boolean)
          .join(',');

        const statsRes  = await fetch(
          `${BASE_URL}/videos?part=statistics,contentDetails&id=${videoIds}&key=${API_KEY}`
        );
        const statsData = await statsRes.json();

        // Build lookup map: videoId → { viewCount, duration }
        const statsMap = {};
        (statsData.items || []).forEach(v => {
          statsMap[v.id] = {
            viewCount: v.statistics?.viewCount || '0',
            duration:  v.contentDetails?.duration || '',
          };
        });

        // Merge into playlist items
        videos = items.map(item => {
          const vid = item.snippet?.resourceId?.videoId;
          return {
            id:          vid,
            title:       item.snippet?.title || '',
            description: item.snippet?.description || '',
            publishedAt: item.snippet?.publishedAt || '',
            thumbnail:
              item.snippet?.thumbnails?.high?.url ||
              item.snippet?.thumbnails?.medium?.url ||
              item.snippet?.thumbnails?.default?.url || '',
            viewCount:   statsMap[vid]?.viewCount || '0',
            duration:    statsMap[vid]?.duration  || '',
          };
        });
      }
    }

    // ── 3. Return combined payload ─────────────────────────
    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        channel: {
          subscriberCount:       stats.hiddenSubscriberCount ? null : (stats.subscriberCount || '0'),
          videoCount:            stats.videoCount    || '0',
          viewCount:             stats.viewCount     || '0',
          hiddenSubscriberCount: stats.hiddenSubscriberCount || false,
        },
        videos,
      }),
    };

  } catch (err) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: 'Internal server error: ' + err.message }),
    };
  }
};
