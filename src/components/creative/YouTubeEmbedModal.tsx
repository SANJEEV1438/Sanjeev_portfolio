import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { getYouTubeEmbedUrl, YouTubePortfolioItem } from '../../data/youtubePortfolio';

interface YouTubeEmbedModalProps {
  item: YouTubePortfolioItem | null;
  onClose: () => void;
}

export function YouTubeEmbedModal({ item, onClose }: YouTubeEmbedModalProps) {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  const isShort = item?.type === 'short';

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={item.label}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full overflow-hidden rounded-2xl border border-white/15 bg-[#111318] text-white shadow-2xl ${
              isShort ? 'max-w-[400px]' : 'max-w-4xl'
            }`}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-electric/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-softblue">
                  {isShort ? 'YouTube Short' : 'YouTube Video'}
                </span>
                <span className="font-display text-sm font-bold text-white">{item.label}</span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-white/80 transition hover:border-softblue hover:text-white"
                >
                  <span>YouTube</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 text-white/80 transition hover:border-white hover:text-white"
                  aria-label="Close video player"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className={isShort ? 'aspect-[9/16] w-full bg-black' : 'aspect-video w-full bg-black'}>
              <iframe
                src={getYouTubeEmbedUrl(item.videoId)}
                title={`Sanjeev S. — ${item.label}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
