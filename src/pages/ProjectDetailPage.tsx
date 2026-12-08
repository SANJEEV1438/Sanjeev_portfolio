import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Github } from 'lucide-react';
import { PROFESSIONAL_PROJECTS } from '../data/professionalProjects';
import { Reveal } from '../components/common/Reveal';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const prefersReducedMotion = useReducedMotion();
  const projectIndex = PROFESSIONAL_PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROFESSIONAL_PROJECTS[projectIndex] : null;
  const nextProject =
    projectIndex >= 0
      ? PROFESSIONAL_PROJECTS[(projectIndex + 1) % PROFESSIONAL_PROJECTS.length]
      : null;

  usePageMeta({
    title: project ? `${project.title} — SANJEEV S. Case Study` : 'Project Not Found — SANJEEV S.',
    description: project ? project.subtitle : 'Technical project case study.',
  });

  if (!project) {
    return (
      <main className="editorial-container py-28 text-center">
        <h1 className="font-display text-3xl font-bold text-charcoal">Project Not Found</h1>
        <p className="mt-3 text-sm text-muted">
          The requested case study could not be located.
        </p>
        <Link
          to="/professional"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Professional Portfolio
        </Link>
      </main>
    );
  }

  return (
    <motion.main
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="pb-24 pt-10 sm:pt-16"
    >
      <div className="editorial-container">
        <Link
          to="/professional#pro-projects"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted transition-colors hover:text-electric"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Projects</span>
        </Link>

        {/* Header */}
        <div className="mt-8 grid gap-8 border-b border-borderline pb-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-electric">
              Project {project.index} // {project.category}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tightest text-charcoal sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <p className="mt-3 text-lg font-medium text-charcoal/80 sm:text-xl">
              {project.subtitle}
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
              {project.overview}
            </p>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-borderline bg-warm p-6 lg:col-span-4">
            <div className="space-y-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Development Status
                </p>
                <p className="mt-1 text-sm font-bold text-charcoal">{project.status}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Timeline
                </p>
                <p className="mt-1 text-sm font-bold text-charcoal">{project.year}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  Technology Stack
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-borderline bg-canvas px-2.5 py-0.5 text-xs font-semibold text-charcoal"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-t border-borderline pt-4">
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-4 py-2 text-xs font-semibold text-canvas hover:bg-electric hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              ) : (
                <span className="rounded-full border border-borderline bg-canvas px-3.5 py-1.5 text-xs font-medium text-muted">
                  Repository URL pending
                </span>
              )}

              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-electric bg-electric px-4 py-2 text-xs font-semibold text-white"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Hero Visual */}
        <Reveal className="mt-10">
          <div className="overflow-hidden rounded-3xl border border-borderline bg-warm">
            <img
              src={project.thumbnail}
              alt={project.thumbnailAlt}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </Reveal>

        {/* Problem & Solution */}
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-borderline bg-canvas p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric">
                01 // Problem Statement
              </p>
              <p className="mt-4 text-base leading-relaxed text-charcoal">
                {project.problemStatement}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="h-full rounded-3xl border border-borderline bg-warm p-7 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric">
                02 // Proposed Solution
              </p>
              <p className="mt-4 text-base leading-relaxed text-charcoal">
                {project.proposedSolution}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Key Features */}
        <Reveal className="mt-10">
          <div className="rounded-3xl border border-borderline bg-canvas p-7 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric">
              03 // Core Features
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm leading-relaxed text-charcoal">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Screenshots */}
        {project.screenshots.length > 0 && (
          <Reveal className="mt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric">
              04 // Visuals &amp; Screens
            </p>
            <div className="mt-5 grid gap-6">
              {project.screenshots.map((shot) => (
                <figure
                  key={shot.caption}
                  className="overflow-hidden rounded-3xl border border-borderline bg-warm"
                >
                  <img
                    src={shot.src}
                    alt={shot.caption}
                    loading="lazy"
                    className="w-full object-cover"
                  />
                  <figcaption className="border-t border-borderline bg-canvas px-6 py-3.5 text-xs font-medium text-muted">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Reveal>
        )}

        {/* Next Project */}
        {nextProject && (
          <div className="mt-16 border-t border-borderline pt-10">
            <Link
              to={`/professional/projects/${nextProject.slug}`}
              className="group flex items-center justify-between rounded-3xl border border-borderline bg-warm p-7 transition-colors hover:border-charcoal sm:p-9"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Next Case Study
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-charcoal sm:text-3xl">
                  {nextProject.title}
                </p>
              </div>
              <ArrowRight className="h-6 w-6 text-charcoal transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-electric" />
            </Link>
          </div>
        )}
      </div>
    </motion.main>
  );
}
