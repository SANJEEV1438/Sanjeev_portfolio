export type ThumbnailCategory =
  | 'All'
  | 'College Events'
  | 'Tech & AI'
  | 'Documentary'
  | 'Gaming & Entertainment'
  | 'Educational';

export interface ThumbnailItem {
  id: string;
  title: string;
  category: Exclude<ThumbnailCategory, 'All'>;
  imageUrl: string;
  beforeImageUrl?: string;
  aspectRatio: '16/9';
  description: string;
  designNotes: string;
}

export const THUMBNAIL_CATEGORIES: ThumbnailCategory[] = [
  'All',
  'College Events',
  'Tech & AI',
  'Documentary',
  'Gaming & Entertainment',
  'Educational',
];

export const THUMBNAILS: ThumbnailItem[] = [
  {
    id: 'thumb-kanal-day1',
    title: 'KANAL 2K26 — Day 1 Highlights (17.02.2026)',
    category: 'College Events',
    imageUrl: '/images/thumbnails/kanal-2k26-day1.jpg',
    aspectRatio: '16/9',
    description:
      'Official YouTube thumbnail for KANAL 2K26 Day 1 at V.S.B. Engineering College featuring campus aerial framing and multi-card event highlights.',
    designNotes:
      'High-contrast display title over campus skyline with framed orange-bordered highlight cutouts.',
  },
  {
    id: 'thumb-kanal-day2',
    title: 'KANAL 2K26 — Day 2 Highlights (18.02.2026)',
    category: 'College Events',
    imageUrl: '/images/thumbnails/kanal-2k26-day2.jpg',
    aspectRatio: '16/9',
    description:
      'Official YouTube thumbnail for KANAL 2K26 Day 2 showcasing robotics, stage performances, and student coverage at V.S.B. Engineering College.',
    designNotes:
      'Consistent series branding with Day 1 for cohesive playlist recognition and instant click clarity.',
  },
  {
    id: 'thumb-vsb-speech',
    title: 'V.S.B. Engineering College — Emotional Keynote Speech',
    category: 'College Events',
    imageUrl: '/images/thumbnails/vsb-speech-thumbnail.jpg',
    aspectRatio: '16/9',
    description:
      'Regional Tamil YouTube thumbnail designed for a keynote address at V.S.B. Engineering College with warm stage lighting and bold readable typography.',
    designNotes:
      'High-contrast yellow/red/white badge hierarchy paired with expressive speaker framing.',
  },
  {
    id: 'thumb-01',
    title: 'AI Workflow Breakdown Thumbnail',
    category: 'Tech & AI',
    imageUrl: '/placeholders/thumb-01.svg',
    aspectRatio: '16/9',
    description: 'High-contrast focal subject paired with minimal 3-word typographic hook.',
    designNotes: 'Built for instant readability at mobile feed scale without visual clutter.',
  },
  {
    id: 'thumb-02',
    title: '24-Hour Hackathon Story Thumbnail',
    category: 'Documentary',
    imageUrl: '/placeholders/thumb-02.svg',
    aspectRatio: '16/9',
    description: 'Story-driven documentary frame emphasizing tension, time pressure, and human emotion.',
    designNotes: 'Balanced warm key light against deep shadow contrast.',
  },
  {
    id: 'thumb-03',
    title: 'Developer Setup & Desk Tour',
    category: 'Tech & AI',
    imageUrl: '/placeholders/thumb-03.svg',
    aspectRatio: '16/9',
    description: 'Clean architectural framing with subtle accent highlights and zero text overload.',
    designNotes: 'Relies on composition and depth rather than clickbait arrows.',
  },
  {
    id: 'thumb-04',
    title: 'Coding & CS Fundamentals Guide',
    category: 'Educational',
    imageUrl: '/placeholders/thumb-04.svg',
    aspectRatio: '16/9',
    description: 'Structured visual hierarchy combining diagram cues with expressive portrait framing.',
    designNotes: 'Designed for high CTR in educational search feeds.',
  },
  {
    id: 'thumb-05',
    title: 'Campus Event Recap Cover',
    category: 'Gaming & Entertainment',
    imageUrl: '/placeholders/thumb-05.svg',
    aspectRatio: '16/9',
    description: 'Dynamic action freeze-frame with bold editorial display typography.',
    designNotes: 'Color-graded to unify stage lighting and title treatment.',
  },
  {
    id: 'thumb-06',
    title: 'Cybersecurity Deep Dive Cover',
    category: 'Tech & AI',
    imageUrl: '/placeholders/thumb-06.svg',
    aspectRatio: '16/9',
    description: 'Minimalist terminal motif with electric blue accent framing.',
    designNotes: 'Sharp geometric balance for technical audience appeal.',
  },
];
