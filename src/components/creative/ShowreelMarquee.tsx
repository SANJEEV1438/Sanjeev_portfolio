import { useState } from 'react';
import { Play } from 'lucide-react';
import {
  YOUTUBE_SHORTS,
  YOUTUBE_VIDEOS,
  YouTubePortfolioItem,
} from '../../data/youtubePortfolio';

const SHOWREEL_ITEMS: YouTubePortfolioItem[] = [...YOUTUBE_VIDEOS, ...YOUTUBE_SHORTS];

function ShowreelCard({ item }: { item: YouTubePortfolioItem }) {
  const maxResUrl = `https://img.youtube.com/vi/${item.videoId}/maxresdefault.jpg`;
  const hqUrl = `https://img.youtube.com/vi/${item.videoId}/hqdefault.jpg`;
  const [src, setSrc] = useState(maxResUrl);

  const isShort = item.type === 'short';

  const handleFallback = () => {
    if (src !== hqUrl) {
      setSrc(hqUrl);
    }
  };

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch ${isShort ? 'YouTube Short' : 'YouTube Video'} ${item.label} on YouTube`}
      className={`group relative shrink-0 overflow-hidden rounded-2xl bg-black transition-transform duration-300 ease-out hover:scale-[1.03] ${
        isShort
          ? 'aspect-[9/16] w-[145px] sm:w-[185px] lg:w-[220px]'
          : 'aspect-video w-[250px] sm:w-[340px] lg:w-[420px]'
      }`}
    >
      <img
        src={src}
        alt={`Sanjeev S. ${isShort ? 'YouTube Short' : 'YouTube Video'} ${item.label}`}
        loading="lazy"
        onError={handleFallback}
        onLoad={(e) => {
          // YouTube returns a 120x90 grey placeholder when maxresdefault is unavailable
          if (e.currentTarget.naturalWidth === 120 && src !== hqUrl) {
            setSrc(hqUrl);
          }
        }}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Subtle dark overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-black/25 transition-colors duration-300 group-hover:bg-black/15"
      />

      {/* Minimal play icon in center */}
      <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-electric">
        <Play className="ml-0.5 h-4 w-4 fill-current" />
      </span>
    </a>
  );
}

export function ShowreelMarquee() {
  return (
    <div className="marquee-wrapper relative w-full overflow-hidden">
      {/* Subtle cinematic edge fades */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#111318] to-transparent sm:w-20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#111318] to-transparent sm:w-20"
      />

      <div className="animate-marquee-linear flex w-max items-center gap-4 py-2 sm:gap-6 motion-reduce:animate-none motion-reduce:overflow-x-auto">
        {SHOWREEL_ITEMS.map((item) => (
          <ShowreelCard key={`set1-${item.id}`} item={item} />
        ))}
        {SHOWREEL_ITEMS.map((item) => (
          <ShowreelCard key={`set2-${item.id}`} item={item} />
        ))}
      </div>
    </div>
  );
}
