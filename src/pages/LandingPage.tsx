import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowDown, ArrowUpRight, Code2, Film } from 'lucide-react';
import { SITE_IDENTITY, SOCIAL_LINKS } from '../data/socialLinks';
import { Reveal } from '../components/common/Reveal';
import { usePageMeta } from '../hooks/usePageMeta';

export function LandingPage() {
  usePageMeta({
    title: 'SANJEEV S. — Personal Portfolio & Creative Studio',
    description:
      'One personal brand, two distinct identities. Explore Sanjeev S. — Software Engineering & Creative Visual Storytelling.',
  });

  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.main
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="relative overflow-hidden"
    >
      {/* Subtle architectural background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-softblue/20 blur-3xl"
      />

      {/* HERO — PERSONAL IDENTITY */}
      <section className="editorial-container relative pb-20 pt-12 sm:pb-28 sm:pt-20">
        <div className="max-w-4xl">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xs font-semibold uppercase tracking-[0.24em] text-electric"
            >
              {SITE_IDENTITY.tagline}
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-display text-[3.25rem] font-bold leading-[0.94] tracking-tightest text-charcoal sm:text-[5rem] lg:text-[6.25rem]"
            >
              {SITE_IDENTITY.brandName}
            </motion.h1>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 space-y-1 font-display text-xl font-semibold tracking-tight text-charcoal sm:text-3xl"
            >
              <p>ENGINEER BY THINKING.</p>
              <p className="text-electric">CREATOR BY PASSION.</p>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.28 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              &ldquo;{SITE_IDENTITY.landingBio}&rdquo;
            </motion.p>

            {/* Social Links & Scroll Cue */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.36 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target={link.id === 'email' ? undefined : '_blank'}
                  rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                  className="inline-flex items-center gap-1.5 rounded-full border border-borderline bg-canvas px-4 py-2 text-xs font-semibold text-charcoal transition-all hover:border-electric hover:text-electric"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                </a>
              ))}

              <a
                href="#choose-experience"
                className="inline-flex items-center gap-2 rounded-full bg-warm px-4 py-2 text-xs font-semibold uppercase tracking-wider text-charcoal transition-colors hover:bg-charcoal hover:text-canvas"
              >
                <span>Choose Experience</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>
            </motion.div>
        </div>
      </section>

      {/* TWO DISTINCT IDENTITIES — ENTRY CARDS */}
      <section
        id="choose-experience"
        className="border-t border-borderline bg-warm py-20 sm:py-28"
      >
        <div className="editorial-container">
          <Reveal>
            <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-electric">
                  Select a Portfolio
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-editorial text-charcoal sm:text-4xl">
                  Two Separate Worlds. One Identity.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                Engineering and creative media live in dedicated spaces—each with its own
                navigation, storytelling, and curated work.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
            {/* CARD 01 — PROFESSIONAL */}
            <Reveal delay={0.05}>
              <Link
                to="/professional"
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-borderline bg-canvas p-8 transition-all duration-500 hover:-translate-y-1 hover:border-charcoal hover:shadow-xl sm:p-10"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-muted">
                      Section 01
                    </span>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-borderline bg-warm text-charcoal transition-colors group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-white">
                      <Code2 className="h-5 w-5" />
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-3xl font-bold tracking-tight text-charcoal sm:text-4xl">
                    PROFESSIONAL
                  </h3>
                  <p className="mt-2 text-lg font-semibold text-electric">
                    &ldquo;Building technology. Solving problems.&rdquo;
                  </p>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                    Explore my software development journey, technical projects, skills and
                    professional achievements.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {['Software Engineering', 'Full Stack', 'Cybersecurity', 'AI Systems'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-borderline bg-warm/70 px-3 py-1 text-xs font-medium text-charcoal"
                        >
                          {tag}
                        </span>
                      ),
                    )}
                  </div>
                </div>

                <div className="mt-10 flex items-center justify-between border-t border-borderline pt-6">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-charcoal transition-colors group-hover:text-electric">
                    EXPLORE PROFESSIONAL
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                  <span className="text-xs font-medium text-muted">/professional</span>
                </div>
              </Link>
            </Reveal>

            {/* CARD 02 — CREATIVE STUDIO */}
            <Reveal delay={0.12}>
              <Link
                to="/creative"
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#262932] bg-[#14161B] p-8 text-[#F3F4F6] transition-all duration-500 hover:-translate-y-1 hover:border-electric hover:shadow-xl sm:p-10"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/60">
                      Section 02
                    </span>
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-white transition-colors group-hover:border-electric group-hover:bg-electric">
                      <Film className="h-5 w-5" />
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    CREATIVE STUDIO
                  </h3>
                  <p className="mt-2 text-lg font-semibold text-softblue">
                    &ldquo;Turning ideas into visuals.&rdquo;
                  </p>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
                    Explore my video edits, thumbnails, posters, cinematography, photography and
                    creative projects.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {['Video Editing', 'YouTube Thumbnails', 'Posters', 'Cinematography'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-white/90"
                        >
                          {tag}
                        </span>
                      ),
                    )}
                  </div>
                </div>

                <div className="mt-10 flex items-center justify-between border-t border-white/15 pt-6">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors group-hover:text-softblue">
                    ENTER CREATIVE STUDIO
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </span>
                  <span className="text-xs font-medium text-white/50">/creative</span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </motion.main>
  );
}
