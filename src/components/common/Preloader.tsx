import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export function Preloader() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('sanjeev_intro_seen');
  });

  useEffect(() => {
    if (!visible) return;
    const duration = prefersReducedMotion ? 200 : 1250;
    const timer = window.setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem('sanjeev_intro_seen', '1');
    }, duration);
    return () => window.clearTimeout(timer);
  }, [visible, prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-canvas px-6"
          aria-hidden="true"
        >
          <div className="w-full max-w-md space-y-5 text-center">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-2xl font-bold tracking-tightest text-charcoal sm:text-3xl"
            >
              SANJEEV S.
            </motion.p>
            <div className="mx-auto h-[2px] w-48 overflow-hidden bg-borderline">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: prefersReducedMotion ? 0.1 : 1.0, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-electric"
              />
            </div>
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="text-xs font-medium uppercase tracking-[0.22em] text-muted"
            >
              Portfolio &amp; Creative Studio
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
