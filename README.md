# SANJEEV S. | Personal Portfolio & Creative Studio

\<p align="center">
&#x20; \<strong>ENGINEER BY THINKING. CREATOR BY PASSION.\</strong>
\</p>

\<p align="center">   A dual-identity personal portfolio showcasing software engineering, technical projects, creative media, and visual storytelling. \</p>

\<p align="center">   \<a href="[https://sanjeev-portfolio-omega-topaz.vercel.app](https://sanjeev-portfolio-omega-topaz.vercel.app)">Live Portfolio\</a> •   \<a href="[https://sanjeev-portfolio-omega-topaz.vercel.app/professional](https://sanjeev-portfolio-omega-topaz.vercel.app/professional)">Professional\</a> •   \<a href="[https://sanjeev-portfolio-omega-topaz.vercel.app/creative](https://sanjeev-portfolio-omega-topaz.vercel.app/creative)">Creative Studio\</a> \</p>

---

## Overview

**SANJEEV S.** is a modern, responsive personal portfolio built around one personal identity and two distinct professional experiences.

Instead of combining everything into a conventional portfolio, the website separates engineering expertise from creative capabilities through two dedicated environments.

| Professional Portfolio  | Creative Studio         |
| ----------------------- | ----------------------- |
| Software Engineering    | Video Editing           |
| Full-Stack Development  | Cinematography          |
| Technical Projects      | Creative Showreel       |
| Skills & Certifications | YouTube Videos & Shorts |
| Education & Leadership  | Creative Tools & Media  |

The platform provides visitors with a clear way to explore technical achievements, creative work, and professional opportunities.

**Live Production:** [sanjeev-portfolio-omega-topaz.vercel.app](https://sanjeev-portfolio-omega-topaz.vercel.app)

---

## Experience Architecture

### 01. Main Landing Page — `/`

The central entry point introduces the personal brand through:

**SANJEEV S.**

*ENGINEER BY THINKING. CREATOR BY PASSION.*

Features:

- Minimal, editorial-style landing experience.
- Two dedicated navigation cards.
- Separate entry points for Professional and Creative Studio.
- Persistent navigation between both experiences.
- Consistent personal branding across the website.

### 02. Professional Portfolio — `/professional`

\<em>Building solutions through engineering and technology.\</em>

A dedicated environment highlighting software development capabilities, technical knowledge, projects, and professional achievements.

**Hero & Professional Identity**

- NOT JUST ANOTHER DEVELOPER.
- Professional introduction and identity statement.
- GitHub and LinkedIn integration.
- Direct resume download.

**Technical Projects & Case Studies**

| Project                               | Description                                                       |
| ------------------------------------- | ----------------------------------------------------------------- |
| AquaRisk AI                           | Predictive Water Loss Timeline & Counterfactual Simulation Engine |
| VOLT                                  | Cross-Platform Internet Download Manager Concept                  |
| VoxResolve AI                         | Multilingual Complaint Classification Platform                    |
| Smart Classroom & Timetable Scheduler | Academic Allocation & Attendance System                           |

Each project includes a dedicated case-study route:

`/professional/projects/:slug`

**Experience & Leadership**

- Vertical campus leadership timeline.
- Digital Team Manager — V.S.B. Engineering College.
- Hackathon Finalist experience.
- Milestone-based professional presentation.

**Technical Skills**

- Languages: Java, Python, JavaScript, SQL
- Frontend: React, TypeScript
- Backend: Spring Boot
- Database: PostgreSQL
- Additional technical competencies and certifications.

**Education & Certifications**

- Academic background.
- Professional certifications.
- Technical learning achievements.

### 03. Creative Studio — `/creative`

\<em>Where technology meets creativity and visual storytelling.\</em>

A dedicated creative environment showcasing video editing, media production, and digital design capabilities.

**Creative Studio Showreel**

- Infinite linear horizontal video marquee.
- 18 YouTube videos and 8 YouTube Shorts.
- Automatic YouTube thumbnail fetching.
- 16:9 video cards and 9:16 Shorts cards.
- Continuous right-to-left animation.
- Pause-on-hover interaction.
- Direct YouTube navigation.

**My Creative Works**

A dedicated video portfolio featuring:

- All Videos filter.
- YouTube Videos (18).
- YouTube Shorts (8).
- Thumbnail-based video gallery.
- Popup YouTube embed playback.
- Responsive card layout.

**YouTube Thumbnail Gallery**

- Dedicated thumbnail showcase.
- Original 16:9 thumbnail presentation.
- Category filtering.
- Keyboard-accessible full-resolution Lightbox preview.

**Creative Tools & Technologies**

| Tool                | Creative Application                  |
| ------------------- | ------------------------------------- |
| Adobe Premiere Pro  | Professional Video Editing            |
| Adobe After Effects | Motion Graphics & Visual Effects      |
| CapCut              | Short-Form Video Editing              |
| Canva               | Graphic Design & Visual Communication |
| Flow AI             | AI-Assisted Creative Workflows        |

---

## Key Features

### Dual-Identity Experience

Two distinct portfolio environments under one unified personal brand.

### Motion & Interaction

- Framer Motion page transitions.
- GSAP animations with ScrollTrigger.
- Lenis smooth scrolling.
- Scroll-based reveal animations.
- Desktop custom cursor.

### Theme Management

- Dark and Light mode.
- Persistent theme preferences.
- OS theme detection on first visit.
- LocalStorage persistence using `sanjeev_theme`.
- Zero-flash theme initialization.

### Contact & Communication

- Contact forms in both portfolio environments.
- Gmail integration.
- Pre-addressed email composition.
- Automatically populated subject and message.
- Direct communication through `sanjeev.s3359@gmail.com`.

### Accessibility & Responsiveness

- Responsive desktop, tablet, and mobile layouts.
- Keyboard-accessible gallery interactions.
- Reduced-motion support.
- Smooth navigation and transitions.

---

## Technology Stack

The project is developed using a modern frontend ecosystem focused on performance, responsiveness, animation, and maintainability.

| Category         | Technologies         |
| ---------------- | -------------------- |
| Frontend         | React 18, TypeScript |
| Build Tool       | Vite 6               |
| Styling          | Tailwind CSS         |
| Routing          | React Router DOM     |
| Animation        | Framer Motion, GSAP  |
| Smooth Scrolling | Lenis                |
| Icons            | Lucide React         |
| Deployment       | Vercel               |

---

## Project Structure

```text
sanjeev-portfolio/
│
├── public/
│   ├── assets/
│   │   └── Sanjeev-Sivalingam-Resume.pdf
│   │
│   ├── images/
│   │   ├── projects/
│   │   └── thumbnails/
│   │
│   └── placeholders/
│
├── src/
│   ├── components/
│   │   ├── common/
│   │   │   ├── Navbar
│   │   │   ├── Footer
│   │   │   ├── Lightbox
│   │   │   ├── ContactForm
│   │   │   ├── Reveal
│   │   │   └── Theme/Cursor
│   │   │
│   │   ├── creative/
│   │   │   ├── ShowreelMarquee
│   │   │   ├── YouTubePortfolioSection
│   │   │   └── YouTubeEmbedModal
│   │   │
│   │   └── professional/
│   │       └── HeroIdentityStatement
│   │
│   ├── context/
│   │   └── ThemeContext.tsx
│   │
│   ├── data/
│   │   ├── socialLinks.ts
│   │   ├── professionalProjects.ts
│   │   ├── skills.ts
│   │   ├── experience.ts
│   │   ├── creativeVideos.ts
│   │   ├── thumbnails.ts
│   │   └── youtubePortfolio.ts
│   │
│   ├── hooks/
│   │   └── usePageMeta.ts
│   │
│   ├── pages/
│   │   ├── LandingPage.tsx
│   │   ├── ProfessionalPage.tsx
│   │   ├── ProjectDetailPage.tsx
│   │   └── CreativeStudioPage.tsx
│   │
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── index.html
├── tailwind.config.js
├── vercel.json
└── package.json
```

---

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
```

### 2. Navigate to the Project

```bash
cd sanjeev-portfolio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

The application will be available at the local development URL provided by Vite.

### 5. Build for Production

```bash
npm run build
```

---

## Content Management

Portfolio content is maintained through centralized TypeScript configuration files inside `src/data/`.

| File                      | Purpose                                               |
| ------------------------- | ----------------------------------------------------- |
| `socialLinks.ts`          | Personal identity, resume, email, GitHub and LinkedIn |
| `professionalProjects.ts` | Technical projects and case studies                   |
| `skills.ts`               | Technical skills and competencies                     |
| `experience.ts`           | Leadership and experience timeline                    |
| `creativeVideos.ts`       | Creative showreel video configuration                 |
| `youtubePortfolio.ts`     | 18 YouTube Videos and 8 YouTube Shorts                |
| `thumbnails.ts`           | YouTube thumbnail gallery configuration               |

This structure makes it easier to maintain and update portfolio content without modifying the main page components.

---

## Deployment

The portfolio is deployed using **Vercel**.

**Production URL:**
[https://sanjeev-portfolio-omega-topaz.vercel.app](https://sanjeev-portfolio-omega-topaz.vercel.app)

Deployment configuration includes:

- Vite production build.
- Vercel hosting.
- SPA route rewrites through `vercel.json`.
- Dedicated routes for both portfolio experiences.
- Direct project case-study navigation.

---

## Design Philosophy

The portfolio is built around three core principles:

**01 — Identity**

One personal brand with two distinct professional dimensions.

**02 — Experience**

A clean, interactive, motion-driven interface that makes exploration engaging.

**03 — Storytelling**

Presenting engineering achievements and creative work through dedicated visual experiences rather than a conventional list of information.

---

## Connect

**SANJEEV S.**

*Engineering, Creativity & Visual Storytelling.*

- Portfolio: [Visit Website](https://sanjeev-portfolio-omega-topaz.vercel.app)
- Email: [sanjeev.s3359@gmail.com](mailto\:sanjeev.s3359@gmail.com)
- GitHub: Available through the portfolio's existing social links.
- LinkedIn: Available through the portfolio's existing social links.

---

\<p align="center">
&#x20; \<strong>ENGINEER BY THINKING. CREATOR BY PASSION.\</strong>
&#x20; \<br/>
&#x20; Building with logic. Creating with imagination.
\</p>
