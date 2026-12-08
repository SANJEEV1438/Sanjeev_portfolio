export type PosterCategory =
  | 'All'
  | 'College Event Posters'
  | 'Promotional Banners'
  | 'Social Media Designs'
  | 'Admission Creatives'
  | 'Festival Posters'
  | 'Branding & Logos';

export interface PosterItem {
  id: string;
  title: string;
  category: Exclude<PosterCategory, 'All'>;
  imageUrl: string;
  orientation: 'portrait' | 'square' | 'landscape';
  description: string;
  clientOrContext: string;
}

export const POSTER_CATEGORIES: PosterCategory[] = [
  'All',
  'College Event Posters',
  'Promotional Banners',
  'Social Media Designs',
  'Admission Creatives',
  'Festival Posters',
  'Branding & Logos',
];

export const POSTERS: PosterItem[] = [
  {
    id: 'poster-01',
    title: 'Annual Technical Symposium Key Visual',
    category: 'College Event Posters',
    imageUrl: '/placeholders/poster-01.svg',
    orientation: 'portrait',
    description: 'Editorial typographic poster combining bold Swiss grid alignment with modern tech motifs.',
    clientOrContext: 'Campus Technical Event',
  },
  {
    id: 'poster-02',
    title: 'Cultural Fest Stage Announcement',
    category: 'Festival Posters',
    imageUrl: '/placeholders/poster-02.svg',
    orientation: 'portrait',
    description: 'Vibrant festival poster engineered for both print standees and Instagram stories.',
    clientOrContext: 'Student Cultural Committee',
  },
  {
    id: 'poster-03',
    title: 'Engineering Admissions Campaign Banner',
    category: 'Admission Creatives',
    imageUrl: '/placeholders/poster-03.svg',
    orientation: 'landscape',
    description: 'Clean institutional campaign creative highlighting academic excellence and campus life.',
    clientOrContext: 'Institutional Outreach',
  },
  {
    id: 'poster-04',
    title: 'Workshop Series Social Carousel',
    category: 'Social Media Designs',
    imageUrl: '/placeholders/poster-04.svg',
    orientation: 'square',
    description: 'Modular social media template system for recurring student developer workshops.',
    clientOrContext: 'Digital Team',
  },
  {
    id: 'poster-05',
    title: 'Hackathon Countdown Promotional Banner',
    category: 'Promotional Banners',
    imageUrl: '/placeholders/poster-05.svg',
    orientation: 'landscape',
    description: 'High-impact wide banner announcing registration deadlines and prize tracks.',
    clientOrContext: 'Tech Club Promo',
  },
  {
    id: 'poster-06',
    title: 'Student Club Identity & Monogram',
    category: 'Branding & Logos',
    imageUrl: '/placeholders/poster-06.svg',
    orientation: 'square',
    description: 'Minimalist geometric logomark and typography pairing for a campus media collective.',
    clientOrContext: 'Campus Media Collective',
  },
];
