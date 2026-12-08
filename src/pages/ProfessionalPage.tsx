import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Briefcase,
  FileText,
  GraduationCap,
  Terminal,
  Users,
} from 'lucide-react';
import { SITE_IDENTITY, SOCIAL_LINKS } from '../data/socialLinks';
import { PROFESSIONAL_PROJECTS } from '../data/professionalProjects';
import { SKILL_GROUPS } from '../data/skills';
import { CERTIFICATIONS, EDUCATION_INFO, EXPERIENCE_TIMELINE } from '../data/experience';
import { Reveal } from '../components/common/Reveal';
import { HeroIdentityStatement } from '../components/professional/HeroIdentityStatement';
import { ContactForm } from '../components/common/ContactForm';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProfessionalPage() {
  usePageMeta({
    title: 'SANJEEV S. — Professional Software Portfolio',
    description:
      'Computer Science Engineering student passionate about software development, cybersecurity, artificial intelligence, and practical digital solutions.',
  });

  const prefersReducedMotion = useReducedMotion();
  const githubLink = SOCIAL_LINKS.find((s) => s.id === 'github');
  const linkedinLink = SOCIAL_LINKS.find((s) => s.id === 'linkedin');

  return (
    <motion.main
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      {/* HERO */}
      <section id="pro-home" className="editorial-container pb-20 pt-12 sm:pb-28 sm:pt-20">
        <div className="max-w-4xl">
            <HeroIdentityStatement />

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-xs font-semibold uppercase tracking-[0.22em] text-electric"
            >
              Section 01 // Professional Portfolio
            </motion.p>

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="mt-4 font-display text-4xl font-bold leading-[1.02] tracking-tightest text-charcoal sm:text-6xl lg:text-7xl"
            >
              {SITE_IDENTITY.brandName}
            </motion.h1>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="mt-4 font-display text-xl font-semibold tracking-tight text-charcoal sm:text-2xl"
            >
              <p>SOFTWARE DEVELOPER</p>
              <p className="text-electric">TECHNOLOGY ENTHUSIAST.</p>
            </motion.div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
            >
              &ldquo;Computer Science Engineering student passionate about software development,
              cybersecurity, artificial intelligence and building practical digital solutions.&rdquo;
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.32 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#pro-projects"
                className="inline-flex items-center gap-2 rounded-full bg-charcoal px-6 py-3 text-xs font-semibold uppercase tracking-wider text-canvas transition-colors hover:bg-electric hover:text-white"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              {SITE_IDENTITY.resumeUrl ? (
                <a
                  href={SITE_IDENTITY.resumeUrl}
                  download="Sanjeev-Sivalingam-Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-full border border-charcoal bg-canvas px-5 py-3 text-xs font-semibold uppercase tracking-wider text-charcoal transition-colors hover:border-electric hover:bg-electric hover:text-white"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Configure SITE_IDENTITY.resumeUrl in src/data/socialLinks.ts to enable"
                  aria-label="View Resume (resume URL pending configuration)"
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-borderline bg-warm px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted opacity-80"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>View Resume</span>
                </button>
              )}

              {githubLink && (
                <a
                  href={githubLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-borderline bg-canvas px-4 py-3 text-xs font-semibold text-charcoal transition-colors hover:border-electric hover:text-electric"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}

              {linkedinLink && (
                <a
                  href={linkedinLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-borderline bg-canvas px-4 py-3 text-xs font-semibold text-charcoal transition-colors hover:border-electric hover:text-electric"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </motion.div>
        </div>
      </section>

      {/* ABOUT & ACADEMIC JOURNEY */}
      <section id="pro-about" className="border-t border-borderline bg-warm section-padding">
        <div className="editorial-container">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-electric">
              01 // About &amp; Academic Journey
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-editorial text-charcoal sm:text-4xl">
              Engineering Foundations &amp; Focus
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7" delay={0.06}>
              <div className="space-y-5 rounded-3xl border border-borderline bg-canvas p-7 sm:p-9">
                <p className="text-base leading-relaxed text-charcoal sm:text-lg">
                  I am a Computer Science and Engineering undergraduate focused on building
                  dependable, human-centered software systems. My work sits at the intersection of
                  full-stack web architecture, applied AI workflows, and security-conscious design.
                </p>
                <p className="text-sm leading-relaxed text-muted sm:text-base">
                  Whether designing an industrial water-loss simulation concept, structuring
                  multilingual NLP complaint pipelines, or coordinating campus-wide digital teams, I
                  approach problems with structured systems thinking and iterative execution.
                </p>

                <div className="grid gap-4 border-t border-borderline pt-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Technology Interests
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-charcoal">
                      Full Stack Development, Cybersecurity, Artificial Intelligence, Clean UI/UX
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Career Goal
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-charcoal">
                      Engineer resilient software products that solve practical, real-world problems
                      at scale.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5" delay={0.12}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-[#262932] bg-[#14161B] p-7 text-[#F3F4F6] sm:p-9">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-softblue">
                    <GraduationCap className="h-3.5 w-3.5" />
                    <span>Education</span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold leading-snug">
                    {EDUCATION_INFO.degree}
                  </h3>
                  <p className="mt-2 text-base font-medium text-white/85">
                    {EDUCATION_INFO.institution}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-softblue">{EDUCATION_INFO.period}</p>
                </div>

                <div className="mt-8 border-t border-white/15 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                    Core Focus
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                    {EDUCATION_INFO.focus}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TECHNICAL PROJECTS */}
      <section id="pro-projects" className="section-padding">
        <div className="editorial-container">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-electric">
                  02 // Selected Engineering Work
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-editorial text-charcoal sm:text-4xl">
                  Technical Projects &amp; Case Studies
                </h2>
              </div>
              <p className="max-w-md text-sm text-muted">
                Click any project to inspect the problem statement, proposed architecture, feature
                breakdown, and stack.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {PROFESSIONAL_PROJECTS.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.06}>
                <Link
                  to={`/professional/projects/${project.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-borderline bg-canvas transition-all duration-500 hover:-translate-y-1 hover:border-charcoal hover:shadow-lg"
                >
                  <div className="relative overflow-hidden border-b border-borderline bg-warm">
                    <img
                      src={project.thumbnail}
                      alt={project.thumbnailAlt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute left-4 top-4 rounded-full border border-borderline bg-canvas/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-charcoal backdrop-blur-sm">
                      Project {project.index}
                    </span>
                    <span className="absolute right-4 top-4 rounded-full bg-[#14161B]/90 px-3 py-1 text-[11px] font-medium text-[#F3F4F6] backdrop-blur-sm">
                      {project.status}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-electric">
                        {project.category}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-bold text-charcoal">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-charcoal/80">{project.subtitle}</p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">{project.overview}</p>
                    </div>

                    <div className="mt-6 space-y-4 border-t border-borderline pt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-borderline bg-warm px-2.5 py-0.5 text-xs font-medium text-charcoal"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-charcoal transition-colors group-hover:text-electric">
                        Read Case Study
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNICAL SKILLS */}
      <section id="pro-skills" className="border-t border-borderline bg-warm section-padding">
        <div className="editorial-container">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-electric">
              03 // Capabilities
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-editorial text-charcoal sm:text-4xl">
              Technical Skills &amp; Stack
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group, idx) => (
              <Reveal key={group.id} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-borderline bg-canvas p-6">
                  <div>
                    <Terminal className="h-5 w-5 text-electric" />
                    <h3 className="mt-4 font-display text-lg font-bold text-charcoal">
                      {group.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{group.description}</p>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-borderline bg-warm px-3 py-1 text-xs font-semibold text-charcoal"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE, CAMPUS LEADERSHIP & VERTICAL TIMELINE */}
      <section id="pro-experience" className="section-padding">
        <div className="editorial-container">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-electric">
                  04 // Campus Leadership &amp; Experience
                </p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-editorial text-charcoal sm:text-4xl">
                  Leadership &amp; Engineering Timeline
                </h2>
              </div>
              <p className="max-w-md text-sm text-muted">
                Academic progression, campus leadership, hackathon milestones, and applied
                engineering initiatives.
              </p>
            </div>
          </Reveal>

          {/* Featured Campus Leadership Banner */}
          <Reveal delay={0.05} className="mt-10">
            <div className="grid items-center gap-6 rounded-3xl border border-borderline bg-warm p-7 sm:p-9 lg:grid-cols-12">
              <div className="flex items-start gap-4 lg:col-span-5">
                <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-electric text-white">
                  <Users className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-electric">
                    Campus Leadership
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-charcoal">
                    Digital Team Manager
                  </h3>
                  <p className="mt-0.5 text-sm font-semibold text-charcoal/80">
                    V.S.B. Engineering College
                  </p>
                </div>
              </div>
              <div className="lg:col-span-7">
                <p className="text-sm leading-relaxed text-muted">
                  Coordinating student media teams across institutional events, managing digital
                  delivery pipelines, aligning cross-functional collaborators, and ensuring
                  consistent creative and technical execution under tight event deadlines.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    'Event Coordination & Scheduling',
                    'Digital Media & Asset Management',
                    'Cross-Team Collaboration & Mentoring',
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-borderline bg-canvas px-3 py-1 text-xs font-semibold text-charcoal"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Vertical Timeline */}
          <div className="relative mt-14">
            {/* Continuous vertical line */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-4 top-0 w-[2px] bg-borderline md:left-1/2 md:-translate-x-1/2"
            />

            <div className="space-y-10 md:space-y-12">
              {EXPERIENCE_TIMELINE.map((item, idx) => {
                const isLeft = idx % 2 === 0;
                const isHighlighted = item.type === 'Leadership' || item.type === 'Hackathon';

                return (
                  <Reveal key={item.id} delay={idx * 0.06}>
                    <div className="relative flex flex-col md:flex-row md:items-center">
                      {/* Circular milestone marker */}
                      <span
                        aria-hidden="true"
                        className={`absolute left-4 top-7 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-canvas transition-colors md:left-1/2 md:top-1/2 md:-translate-y-1/2 ${
                          isHighlighted
                            ? 'bg-electric ring-4 ring-electric/20'
                            : 'bg-charcoal ring-4 ring-warm'
                        }`}
                      />

                      {/* Timeline Card (alternating left/right on desktop, single column on mobile) */}
                      <div
                        className={`w-full pl-12 md:w-[calc(50%-2.5rem)] md:pl-0 ${
                          isLeft ? 'md:mr-auto md:pr-2' : 'md:ml-auto md:pl-2'
                        }`}
                      >
                        <article
                          className={`rounded-2xl border p-6 transition-colors sm:p-7 ${
                            isHighlighted
                              ? 'border-electric/40 bg-warm/80 hover:border-electric'
                              : 'border-borderline bg-canvas hover:border-charcoal'
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                                isHighlighted
                                  ? 'bg-electric text-white'
                                  : 'border border-borderline bg-warm text-charcoal'
                              }`}
                            >
                              <Briefcase className="h-3 w-3" />
                              {item.type}
                            </span>
                            <span className="text-xs font-bold uppercase tracking-wider text-muted">
                              {item.period}
                            </span>
                          </div>

                          <h3 className="mt-4 font-display text-xl font-bold text-charcoal">
                            {item.role}
                          </h3>
                          <p className="mt-1 text-sm font-semibold text-electric">
                            {item.organization}
                          </p>
                          <p className="mt-3 text-sm leading-relaxed text-muted">
                            {item.description}
                          </p>
                        </article>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS & CERTIFICATIONS */}
      <section id="pro-achievements" className="border-t border-borderline bg-warm section-padding">
        <div className="editorial-container">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-electric">
              05 // Recognition &amp; Learning
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-editorial text-charcoal sm:text-4xl">
              Certifications &amp; Simulations
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CERTIFICATIONS.map((cert, idx) => (
              <Reveal key={cert.id} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-borderline bg-canvas p-6 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between">
                      <Award className="h-5 w-5 text-electric" />
                      <span className="text-xs font-semibold uppercase tracking-wider text-muted">
                        {cert.period}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-charcoal">
                      {cert.role}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-electric">
                      {cert.organization}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{cert.description}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROFESSIONAL CONTACT */}
      <section id="pro-contact" className="section-padding">
        <div className="editorial-container">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-electric">
                06 // Contact
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-editorial text-charcoal sm:text-4xl">
                Let&rsquo;s Build Practical Software Together.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                Open to software development internships, hackathon collaborations, and technical
                conversations around full-stack engineering, AI, and cybersecurity.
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
                {linkedinLink && (
                  <p>
                    <span className="text-muted">LinkedIn: </span>
                    <a
                      href={linkedinLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-charcoal underline decoration-borderline underline-offset-4 hover:text-electric"
                    >
                      {linkedinLink.handle}
                    </a>
                  </p>
                )}
                {githubLink && (
                  <p>
                    <span className="text-muted">GitHub: </span>
                    <a
                      href={githubLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-charcoal underline decoration-borderline underline-offset-4 hover:text-electric"
                    >
                      {githubLink.handle}
                    </a>
                  </p>
                )}
              </div>

              <div className="mt-6">
                {SITE_IDENTITY.resumeUrl ? (
                  <a
                    href={SITE_IDENTITY.resumeUrl}
                    download="Sanjeev-Sivalingam-Resume.pdf"
                    className="inline-flex items-center gap-2 rounded-full border border-charcoal px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-charcoal transition-colors hover:bg-charcoal hover:text-canvas"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>Download Resume</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    title="Configure SITE_IDENTITY.resumeUrl in src/data/socialLinks.ts to enable"
                    className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-borderline bg-warm px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-muted opacity-80"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>View Resume (Link Pending)</span>
                  </button>
                )}
              </div>
            </Reveal>

            <Reveal className="lg:col-span-7" delay={0.08}>
              <ContactForm context="professional" />
            </Reveal>
          </div>
        </div>
      </section>
    </motion.main>
  );
}
