# SANJEEV S. — Personal Portfolio & Creative Studio

A dual-identity personal portfolio website built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lenis, Lucide React, and React Router.

## Architecture

- `/` — **Main Landing Page**: Central personal identity (`SANJEEV S.`) with two distinct entry cards separating engineering from creative media.
- `/professional` — **Professional Portfolio**: Software development, skills, academic timeline, hackathon & certification achievements, leadership, and contact.
- `/professional/projects/:slug` — **Project Case Studies**: Dedicated case studies for AquaRisk AI, VOLT, VoxResolve AI, and Smart Classroom & Timetable Scheduler.
- `/creative` — **Creative Studio**: Showreel, video editing gallery, uncropped 16:9 YouTube thumbnail showcase, masonry poster gallery, cinematography & photography, creative tools, and contact.

## Content Management (`src/data/`)

Update portfolio content without touching UI components:
- `src/data/socialLinks.ts` — Brand identity, portrait, resume path, email, GitHub, LinkedIn, Instagram URLs
- `src/data/professionalProjects.ts` — Technical projects, case studies, GitHub & live demo URLs
- `src/data/skills.ts` — Technical skills grouped by category
- `src/data/experience.ts` — Education, leadership, hackathons, certifications
- `src/data/creativeVideos.ts` — Showreel, video editing gallery, and creative tools
- `src/data/thumbnails.ts` — YouTube thumbnails (16:9 uncropped)
- `src/data/posters.ts` — Posters and graphic design pieces
- `src/data/photography.ts` — Cinematography and photography gallery

## Replacing Placeholders

All placeholder visuals currently live in `public/placeholders/*.svg`. Replace the paths in `src/data/*.ts` with your real `.jpg`, `.png`, `.mp4`, and resume `.pdf` files under `public/assets/`.

## Development & Build

```bash
npm install
npm run dev
npm run build
```
