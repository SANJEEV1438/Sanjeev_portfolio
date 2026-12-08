import { motion, useReducedMotion } from 'framer-motion';

const PILLARS = ['ENGINEERING', 'CREATIVITY', 'INNOVATION'] as const;

export function HeroIdentityStatement() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-7 sm:mb-9"
    >
      <p className="font-display text-lg font-bold leading-snug tracking-tight text-charcoal sm:text-2xl">
        NOT JUST ANOTHER <span className="text-electric">DEVELOPER.</span>
      </p>

      <p className="mt-2 max-w-xl text-sm font-normal leading-relaxed text-muted sm:text-base">
        I build ideas into experiences that solve real problems.
      </p>

      <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-charcoal/80">
        {PILLARS.map((pillar, index) => (
          <span key={pillar} className="inline-flex items-center gap-3">
            <span>{pillar}</span>
            {index < PILLARS.length - 1 && (
              <span aria-hidden="true" className="text-electric">
                /
              </span>
            )}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
