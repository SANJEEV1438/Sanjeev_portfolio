import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Film } from 'lucide-react';
import { CreativeVideo } from '../../data/creativeVideos';

interface VideoModalProps {
  video: CreativeVideo | null;
  onClose: () => void;
}

export function VideoModal({ video, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!video) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [video, onClose]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={video.title}
          onClick={onClose}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-2xl bg-canvas shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-borderline px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-electric">
                  {video.category} &bull; {video.duration}
                </p>
                <h3 className="font-display text-lg font-bold text-charcoal">{video.title}</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-borderline text-charcoal transition-colors hover:bg-warm"
                aria-label="Close video modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="aspect-video w-full bg-charcoal">
              {video.videoUrl ? (
                <video
                  src={video.videoUrl}
                  poster={video.thumbnail}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center text-white">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-30"
                  />
                  <div className="relative z-10 max-w-md space-y-3 rounded-2xl border border-white/15 bg-charcoal/80 p-6 backdrop-blur-md">
                    <Film className="mx-auto h-8 w-8 text-softblue" />
                    <p className="font-display text-base font-semibold">
                      Video Source Not Configured Yet
                    </p>
                    <p className="text-xs leading-relaxed text-white/75">
                      Add your MP4/WebM path to <code className="text-softblue">videoUrl</code> in{' '}
                      <code className="text-softblue">src/data/creativeVideos.ts</code> to enable
                      native HTML5 playback with full-screen and transport controls.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-3 bg-canvas px-5 py-4">
              <p className="text-sm leading-relaxed text-muted">{video.description}</p>
              <div className="flex flex-wrap gap-2">
                {video.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-borderline bg-warm px-3 py-1 text-xs font-medium text-charcoal"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
