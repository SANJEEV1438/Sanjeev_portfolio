import { useState } from 'react';
import { ArrowDown, Film, Play, Smartphone } from 'lucide-react';
import {
  getYouTubeThumbnailUrl,
  YOUTUBE_SHORTS,
  YOUTUBE_VIDEOS,
  YouTubePortfolioItem,
} from '../../data/youtubePortfolio';
import { Reveal } from '../common/Reveal';
import { YouTubeEmbedModal } from './YouTubeEmbedModal';

type PortfolioFilter = 'All' | 'YouTube Videos' | 'YouTube Shorts';

const FILTER_OPTIONS: PortfolioFilter[] = ['All', 'YouTube Videos', 'YouTube Shorts'];

function YouTubeThumbnailCard({
  item,
  onSelect,
}: {
  item: YouTubePortfolioItem;
  onSelect: (item: YouTubePortfolioItem) => void;
}) {
  const [imgSrc, setImgSrc] = useState(() => getYouTubeThumbnailUrl(item.videoId, 'maxres'));
  const isShort = item.type === 'short';

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      aria-label={`Play ${item.type === 'short' ? 'YouTube Short' : 'YouTube Video'} ${item.label}`}
      className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#161922] text-left transition-all duration-300 hover:-translate-y-1 hover:border-electric/70 hover:shadow-[0_0_28px_rgba(49,92,245,0.18)]"
    >
      <div
        className={`relative w-full overflow-hidden bg-black ${
          isShort ? 'aspect-[9/16]' : 'aspect-video'
        }`}
      >
        <img
          src={imgSrc}
          alt={`Sanjeev S. ${item.type === 'short' ? 'YouTube Short' : 'YouTube Video'} — ${item.label}`}
          loading="lazy"
          onError={() => {
            const fallback = getYouTubeThumbnailUrl(item.videoId, 'hq');
            if (imgSrc !== fallback) setImgSrc(fallback);
          }}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-60"
        />

        {/* Play Button Overlay */}
        <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/70 text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-electric group-hover:bg-electric">
          <Play className="ml-0.5 h-5 w-5 fill-current" />
        </span>

        {/* Format & Index Badge */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
          <span className="rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
            {item.label}
          </span>
          <span className="rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-softblue backdrop-blur-sm">
            {isShort ? '9:16 Short' : '16:9 Video'}
          </span>
        </div>
      </div>
    </button>
  );
}

export function YouTubePortfolioSection() {
  const [filter, setFilter] = useState<PortfolioFilter>('All');
  const [activeItem, setActiveItem] = useState<YouTubePortfolioItem | null>(null);

  const showVideos = filter === 'All' || filter === 'YouTube Videos';
  const showShorts = filter === 'All' || filter === 'YouTube Shorts';

  return (
    <section
      id="studio-video-portfolio"
      className="border-t border-white/10 bg-[#0B0C0E] py-20 text-[#F3F4F6] sm:py-28"
    >
      <div className="editorial-container">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-softblue">
                Video Editing Portfolio
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-editorial text-white sm:text-5xl">
                My Creative Works
              </h2>
              <p className="mt-3 max-w-xl text-sm italic text-white/70 sm:text-base">
                A collection of videos and short-form content edited by me.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Video portfolio filter">
              {FILTER_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFilter(option)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    filter === option
                      ? 'bg-electric text-white shadow-[0_0_20px_rgba(49,92,245,0.35)]'
                      : 'border border-white/15 bg-[#161922] text-white/80 hover:border-white/40 hover:text-white'
                  }`}
                >
                  {option}
                  {option === 'YouTube Videos' && ` (${YOUTUBE_VIDEOS.length})`}
                  {option === 'YouTube Shorts' && ` (${YOUTUBE_SHORTS.length})`}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Category 1: YouTube Videos */}
        {showVideos && (
          <div className="mt-14">
            <Reveal>
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <Film className="h-4 w-4 text-softblue" />
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    YouTube Videos
                  </h3>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-white/50">
                  {YOUTUBE_VIDEOS.length} Videos
                </span>
              </div>
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {YOUTUBE_VIDEOS.map((video) => (
                <YouTubeThumbnailCard
                  key={video.id}
                  item={video}
                  onSelect={setActiveItem}
                />
              ))}
            </div>
          </div>
        )}

        {/* Category 2: YouTube Shorts */}
        {showShorts && (
          <div className="mt-16">
            <Reveal>
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2.5">
                  <Smartphone className="h-4 w-4 text-softblue" />
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    YouTube Shorts
                  </h3>
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-white/50">
                  {YOUTUBE_SHORTS.length} Shorts
                </span>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:gap-5">
              {YOUTUBE_SHORTS.map((short) => (
                <YouTubeThumbnailCard
                  key={short.id}
                  item={short}
                  onSelect={setActiveItem}
                />
              ))}
            </div>
          </div>
        )}

        {/* Closing Statement & CTA */}
        <Reveal className="mt-20">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-white/10 bg-[#14161D] px-7 py-10 text-center sm:flex-row sm:px-10 sm:text-left">
            <p className="font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
              &ldquo;Every frame tells a story. Every edit creates an experience.&rdquo;
            </p>
            <a
              href="#studio-thumbnails"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-electric px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all hover:bg-softblue hover:text-[#0B0C0E]"
            >
              <span>Explore My Creative Work</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>
      </div>

      <YouTubeEmbedModal item={activeItem} onClose={() => setActiveItem(null)} />
    </section>
  );
}
