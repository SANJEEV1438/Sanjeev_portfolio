export type YouTubeItemType = 'video' | 'short';

export interface YouTubePortfolioItem {
  id: string;
  videoId: string;
  url: string;
  type: YouTubeItemType;
  label: string;
}

export function extractYouTubeId(url: string): string {
  const shortMatch = url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]+)/);
  if (shortMatch?.[1]) return shortMatch[1];

  const youtuBeMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
  if (youtuBeMatch?.[1]) return youtuBeMatch[1];

  const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
  if (watchMatch?.[1]) return watchMatch[1];

  return url;
}

export function getYouTubeThumbnailUrl(videoId: string, quality: 'maxres' | 'hq' = 'hq'): string {
  return quality === 'maxres'
    ? `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`
    : `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

export function getYouTubeEmbedUrl(videoId: string): string {
  return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
}

const YOUTUBE_VIDEO_URLS = [
  'https://youtu.be/pJsaQm-BagU',
  'https://youtu.be/YLRJNSUNAHc',
  'https://youtu.be/mK9qSzi0-ow',
  'https://youtu.be/tj5j7N6mAVA',
  'https://youtu.be/sVTlL-EXkmc',
  'https://youtu.be/4qYfPJ7dIhA',
  'https://youtu.be/vR9kB4hniQ0',
  'https://youtu.be/K3N_xxINJVo',
  'https://youtu.be/TXl4aFt9MPI',
  'https://youtu.be/Ny9xEP0Pcdg',
  'https://youtu.be/hxz2g_Z4M5M',
  'https://youtu.be/zwtTRdTlRkQ',
  'https://youtu.be/c8YxZNfQmyM',
  'https://youtu.be/qk8LWwwK3X4',
  'https://youtu.be/WSVzAIuaNEk',
  'https://youtu.be/qi7Zsvuk9wg',
  'https://youtu.be/OvtcSR7X5X0',
  'https://youtu.be/9L3C1YzhUNs',
] as const;

const YOUTUBE_SHORT_URLS = [
  'https://youtube.com/shorts/uenndu8VawY',
  'https://youtube.com/shorts/XwqKHWm7irM',
  'https://youtube.com/shorts/aUWkKyANLGc',
  'https://youtube.com/shorts/GD__XEYrz2s',
  'https://youtube.com/shorts/yyNRDHxXh94',
  'https://youtube.com/shorts/d_cjowSkRTs',
  'https://youtube.com/shorts/1qyCn3xR1q0',
  'https://youtube.com/shorts/yB07drIALds',
] as const;

export const YOUTUBE_VIDEOS: YouTubePortfolioItem[] = YOUTUBE_VIDEO_URLS.map((url, idx) => {
  const videoId = extractYouTubeId(url);
  return {
    id: `yt-video-${idx + 1}`,
    videoId,
    url,
    type: 'video',
    label: `Edit ${String(idx + 1).padStart(2, '0')}`,
  };
});

export const YOUTUBE_SHORTS: YouTubePortfolioItem[] = YOUTUBE_SHORT_URLS.map((url, idx) => {
  const videoId = extractYouTubeId(url);
  return {
    id: `yt-short-${idx + 1}`,
    videoId,
    url,
    type: 'short',
    label: `Short ${String(idx + 1).padStart(2, '0')}`,
  };
});
