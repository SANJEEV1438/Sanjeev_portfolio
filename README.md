# SANJEEV S. — Dual-Identity Personal Portfolio & Creative Studio

A modern, responsive personal portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, **GSAP**, and **Lenis**.

The site is designed around **one personal brand (`SANJEEV S.`) with two completely separate portfolio experiences**:

- **Professional Portfolio (`/professional`)** — Software engineering, full-stack projects, technical skills, education, campus leadership timeline, certifications, and resume download.
- **Creative Studio (`/creative`)** — Video editing showreel, YouTube Videos & Shorts portfolio, YouTube thumbnail gallery, creative tools, and collaboration contact.

**Live Production URL:** https://sanjeev-portfolio-omega-topaz.vercel.app

---

## Key Features

### 1. Dual-Identity Architecture
- **Main Landing (`/`)**: Establishes `SANJEEV S.` (`ENGINEER BY THINKING. CREATOR BY PASSION.`) with two dedicated entry cards (`PROFESSIONAL` and `CREATIVE STUDIO`) that keep engineering and creative media cleanly separated.
- **Persistent Cross-Navigation**: Sticky editorial navbar with section anchors, instant return to `/`, and one-click switching between Professional Portfolio and Creative Studio.

### 2. Professional Portfolio (`/professional`)
- **Hero Identity & Resume Download**: Features the `"NOT JUST ANOTHER DEVELOPER."` identity statement, GitHub/LinkedIn links, and a direct **Download Resume** button serving `/assets/Sanjeev-Sivalingam-Resume.pdf`.
- **Technical Projects & Case Studies (`/professional/projects/:slug`)**:
  - **01 — AquaRisk AI**: Predictive Water Loss Timeline & Counterfactual Simulation Engine
  - **02 — VOLT**: Cross-Platform Internet Download Manager Concept
  - **03 — VoxResolve AI**: Multilingual Complaint Classification Platform
  - **04 — Smart Classroom & Timetable Scheduler**: Academic Allocation & Attendance System
- **Vertical Campus Leadership & Experience Timeline**: Continuous vertical timeline with circular milestone markers, alternating desktop layout, and highlighted Leadership (`Digital Team Manager`, V.S.B. Engineering College) and Hackathon Finalist entries.
- **Skills & Certifications**: Categorized technical stack (`Java`, `Python`, `JavaScript`, `React`, `TypeScript`, `Spring Boot`, `PostgreSQL`, `SQL`) and verified certifications.

### 3. Creative Studio (`/creative`)
- **Infinite Linear Showreel Marquee**: Continuous right-to-left CSS marquee (`@keyframes marquee-linear`) showcasing all 18 YouTube Videos (`16:9`) and 8 YouTube Shorts (`9:16`) with pause-on-hover, automatic YouTube thumbnail fetching (`maxresdefault.jpg` with `hqdefault.jpg` fallback), and direct YouTube links.
- **My Creative Works (Video Editing Portfolio)**: Filterable showcase (`All`, `YouTube Videos (18)`, `YouTube Shorts (8)`) with popup YouTube embed playback.
- **YouTube Thumbnails Gallery**: Uncropped `16:9` thumbnail showcase with category filtering and keyboard-navigable full-resolution Lightbox preview.
- **Creative Tools**: Highlights `Adobe Premiere Pro`, `Adobe After Effects`, `CapCut`, `Canva`, and `Flow AI`.

### 4. Global UX, Theme & Contact
- **Dark / Light Theme Switcher**: Sun/Moon toggle in the navbar with `localStorage` persistence (`sanjeev_theme`), OS `prefers-color-scheme` detection on first visit, and zero-flash initialization.
- **Gmail Contact Integration**: Contact forms in both sections open Google Mail (`mail.google.com`) pre-addressed to `sanjeev.s3359@gmail.com` with the visitor's subject and message pre-filled.
- **Motion & Accessibility**: Lenis smooth scrolling, Framer Motion page transitions & scroll reveals, desktop custom cursor, and `prefers-reduced-motion` support.

---

## Tech Stack

- **Frontend:** React 18, TypeScript, React Router DOM
- **Styling:** Tailwind CSS (CSS custom properties for Dark/Light theming)
- **Animation:** Framer Motion, GSAP (`ScrollTrigger`), Lenis
- **Icons:** Lucide React
- **Build & Hosting:** Vite 6, Vercel (`vercel.json` SPA rewrites)

---

## Project Structure

```text
sanjeev-portfolio/
├── public/
│   ├── assets/
│   │   └── Sanjeev-Sivalingam-Resume.pdf
│   ├── images/
│   │   ├── projects/          # Bespoke 16:10 project UI visuals
│   │   └── thumbnails/        # YouTube thumbnail exports
│   └── placeholders/          # Editorial SVG placeholders
├── src/
│   ├── components/
│   │   ├── common/            # Navbar, Footer, Lightbox, ContactForm, Reveal, Theme/Cursor
│   │   ├── creative/          # ShowreelMarquee, YouTubePortfolioSection, YouTubeEmbedModal
│   │   └── professional/      # HeroIdentityStatement
│   ├── context/
│   │   └── ThemeContext.tsx   # Dark/Light theme state & persistence
│   ├── data/                  # Central typed content configuration
│   │   ├── socialLinks.ts
│   │   ├── professionalProjects.ts
│   │   ├── skills.ts
│   │   ├── experience.ts
│   │   ├── creativeVideos.ts
│   │   ├── thumbnails.ts
│   │   └── youtubePortfolio.ts
│   ├── hooks/
│   │   └── usePageMeta.ts
│   ├── pages/
│   │   ├── LandingPage.tsx
│   │   ├── ProfessionalPage.tsx
│   │   ├── ProjectDetailPage.tsx
│   │   └── CreativeStudioPage.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── tailwind.config.js
├── vercel.json
└── package.json
```

---

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

---

## Content Configuration

All portfolio links, projects, skills, timelines, and media items are managed in `src/data/`:
- `src/data/socialLinks.ts` — Identity details, resume PDF path, email, GitHub, and LinkedIn URLs
- `src/data/professionalProjects.ts` — Technical projects and case studies
- `src/data/youtubePortfolio.ts` — 18 YouTube Videos and 8 YouTube Shorts URLs
- `src/data/thumbnails.ts` — YouTube thumbnail showcase items

---

**SANJEEV S.** — *Engineering, Creativity & Visual Storytelling.*
