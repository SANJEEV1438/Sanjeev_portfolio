import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export interface LightboxItem {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  imageUrl: string;
}

interface LightboxProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onChangeIndex }: LightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen && activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-sm sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={onClose}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-canvas shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-borderline px-5 py-3.5">
              <div>
                <h3 className="font-display text-base font-bold text-charcoal sm:text-lg">
                  {current.title}
                </h3>
                {current.subtitle && (
                  <p className="text-xs font-medium uppercase tracking-wider text-electric">
                    {current.subtitle}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-borderline text-charcoal transition-colors hover:bg-warm"
                aria-label="Close preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-warm/60 p-4 sm:p-6">
              <img
                src={current.imageUrl}
                alt={current.title}
                className="max-h-[65vh] w-auto max-w-full rounded-lg object-contain"
              />

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-borderline bg-canvas/90 p-2.5 text-charcoal shadow-sm transition hover:border-electric hover:text-electric"
                    aria-label="Previous item"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-borderline bg-canvas/90 p-2.5 text-charcoal shadow-sm transition hover:border-electric hover:text-electric"
                    aria-label="Next item"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {current.description && (
              <div className="border-t border-borderline bg-canvas px-5 py-3.5">
                <p className="text-sm text-muted">{current.description}</p>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
