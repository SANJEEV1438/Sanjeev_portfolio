import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Film, Sparkles } from 'lucide-react';
import { SITE_IDENTITY, SOCIAL_LINKS } from '../data/socialLinks';
import { CREATIVE_TOOLS, SHOWREEL_DATA } from '../data/creativeVideos';
import { THUMBNAIL_CATEGORIES, THUMBNAILS, ThumbnailCategory } from '../data/thumbnails';
import { Reveal } from '../components/common/Reveal';
import { Lightbox, LightboxItem } from '../components/common/Lightbox';
import { ShowreelMarquee } from '../components/creative/ShowreelMarquee';
import { YouTubePortfolioSection } from '../components/creative/YouTubePortfolioSection';
import { ContactForm } from '../components/common/ContactForm';
import { usePageMeta } from '../hooks/usePageMeta';

export function CreativeStudioPage() {
  usePageMeta({
    title: 'SANJEEV S. — Creative Studio',
    description:
      'Visual storytelling through video editing, YouTube Shorts, and YouTube thumbnail design.',
  });

  const prefersReducedMotion = useReducedMotion();

  // Filters
  const [thumbFilter, setThumbFilter] = useState<ThumbnailCategory>('All');

  // Lightbox
  const [lightboxState, setLightboxState] = useState<{
    items: LightboxItem[];
    index: number | null;
  }>({ items: [], index: null });

  const filteredThumbs =
    thumbFilter === 'All'
      ? THUMBNAILS
      : THUMBNAILS.filter((t) => t.category === thumbFilter);

  const instagramLink = SOCIAL_LINKS.find((s) => s.id === 'instagram');

  const openLightbox = (items: LightboxItem[], index: number) => {
    setLightboxState({ items, index });
  };

  return (
    <motion.main
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* CREATIVE HERO */}
      <section id="studio-home" className="editorial-container pb-16 pt-12 sm:pb-24 sm:pt-20">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xs font-semibold uppercase tracking-[0.24em] text-electric"
            >
              Section 02 // Visual Storytelling
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="mt-4 font-display text-4xl font-bold leading-[0.98] tracking-tightest text-charcoal sm:text-6xl lg:text-7xl"
            >
              {SITE_IDENTITY.brandName}
              <span className="mt-1 block text-electric">CREATIVE STUDIO.</span>
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="mt-6 max-w-2xl font-display text-xl font-semibold text-charcoal sm:text-2xl"
            >
              &ldquo;Visual storytelling through editing, design and cinematography.&rdquo;
            </motion.p>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base"
            >
              &ldquo;Exploring creativity through motion, composition, color, storytelling and
              digital experiences.&rdquo;
            </motion.p>

            <div className="mt-6">
              <a
                href="#studio-showreel"
                className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-canvas transition-colors hover:bg-electric hover:text-white"
              >
                Watch Showreel <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* A. SHOWREEL */}
      <section
        id="studio-showreel"
        className="border-t border-borderline bg-[#111318] py-16 text-[#F3F4F6] sm:py-24"
      >
        <div className="editorial-container">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-softblue">
                  Featured Reel
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-editorial sm:text-4xl">
                  {SHOWREEL_DATA.title}
                </h2>
              </div>
              <p className="text-xs font-medium uppercase tracking-widest text-white/60">
                18 Videos &bull; 8 Shorts &bull; Hover to Pause
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-10">
          <ShowreelMarquee />
        </div>
      </section>

      {/* B. VIDEO EDITING PORTFOLIO (YOUTUBE VIDEOS & SHORTS) */}
      <YouTubePortfolioSection />

      {/* C. YOUTUBE THUMBNAILS (UNCROPPED 16:9) */}
      <section id="studio-thumbnails" className="border-t border-borderline bg-warm section-padding">
        <div className="editorial-container">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-electric">
                  Thumbnail Design
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-editorial text-charcoal sm:text-4xl">
                  YouTube Thumbnails
                </h2>
                <p className="mt-2 max-w-xl text-sm text-muted">
                  Displayed in their exact 16:9 aspect ratio without cropping or distortion. Click
                  any frame for full-resolution preview.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {THUMBNAIL_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setThumbFilter(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      thumbFilter === cat
                        ? 'bg-charcoal text-canvas'
                        : 'border border-borderline bg-canvas text-charcoal hover:border-charcoal'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredThumbs.map((thumb, idx) => (
              <Reveal key={thumb.id} delay={idx * 0.05}>
                <button
                  type="button"
                  onClick={() =>
                    openLightbox(
                      filteredThumbs.map((t) => ({
                        id: t.id,
                        title: t.title,
                        subtitle: t.category,
                        description: `${t.description} — ${t.designNotes}`,
                        imageUrl: t.imageUrl,
                      })),
                      idx,
                    )
                  }
                  className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-borderline bg-canvas text-left transition-all duration-300 hover:-translate-y-1 hover:border-electric hover:shadow-md"
                >
                  <div className="aspect-video w-full overflow-hidden bg-warm">
                    <img
                      src={thumb.imageUrl}
                      alt={thumb.title}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-electric">
                      {thumb.category}
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold text-charcoal">
                      {thumb.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{thumb.description}</p>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* F. CREATIVE TOOLS */}
      <section className="border-t border-borderline py-16 sm:py-20">
        <div className="editorial-container">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-electric">
              Tools &amp; Software
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-editorial text-charcoal sm:text-3xl">
              Creative Tools Used
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CREATIVE_TOOLS.map((tool, idx) => (
              <Reveal key={tool.name} delay={idx * 0.06}>
                <div className="rounded-2xl border border-borderline bg-warm/60 p-6">
                  <div className="flex items-center gap-2.5">
                    {idx === 0 ? (
                      <Sparkles className="h-4 w-4 text-electric" />
                    ) : (
                      <Film className="h-4 w-4 text-electric" />
                    )}
                    <h3 className="font-display text-lg font-bold text-charcoal">{tool.name}</h3>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-muted">{tool.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* G. CREATIVE CONTACT */}
      <section id="studio-contact" className="border-t border-borderline bg-warm section-padding">
        <div className="editorial-container">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-electric">
                Creative Collaboration
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight tracking-editorial text-charcoal sm:text-4xl">
                HAVE A STORY TO TELL?
                <span className="mt-1 block text-electric">LET&rsquo;S CREATE SOMETHING.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Available for video editing, YouTube thumbnail design, campus &amp; event posters,
                and visual storytelling collaborations.
              </p>

              <div className="mt-8 space-y-3 text-sm font-medium">
                <p>
                  <span className="text-muted">Email: </span>
                  <a
                    href={SITE_IDENTITY.email}
                    className="font-semibold text-charcoal underline decoration-borderline underline-offset-4 hover:text-electric"
                  >
                    {SITE_IDENTITY.emailDisplay}
                  </a>
                </p>
                {instagramLink && (
                  <p>
                    <span className="text-muted">Instagram: </span>
                    <a
                      href={instagramLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-charcoal underline decoration-borderline underline-offset-4 hover:text-electric"
                    >
                      {instagramLink.handle}
                    </a>
                  </p>
                )}
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={0.08}>
              <ContactForm context="creative" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      <Lightbox
        items={lightboxState.items}
        activeIndex={lightboxState.index}
        onClose={() => setLightboxState({ items: [], index: null })}
        onChangeIndex={(index) => setLightboxState((prev) => ({ ...prev, index }))}
      />
    </motion.main>
  );
}
