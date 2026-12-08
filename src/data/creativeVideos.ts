export type VideoCategory =
  | 'All'
  | 'Event Highlights'
  | 'Promotional Videos'
  | 'Cinematic Edits'
  | 'Social Media Videos'
  | 'Short-form Videos'
  | 'College Events';

export interface CreativeVideo {
  id: string;
  title: string;
  category: Exclude<VideoCategory, 'All'>;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  description: string;
  tools: string[];
  featured?: boolean;
}

export const VIDEO_CATEGORIES: VideoCategory[] = [
  'All',
  'Event Highlights',
  'Promotional Videos',
  'Cinematic Edits',
  'Social Media Videos',
  'Short-form Videos',
  'College Events',
];

export const SHOWREEL_DATA = {
  title: 'CREATIVE STUDIO SHOWREEL',
  category: 'Visual Storytelling & Motion',
  posterUrl: '/placeholders/showreel-poster.svg',
  // Replace with your hosted MP4/WebM URL or /assets/showreel.mp4
  videoUrl: '',
  caption:
    'A curated reel of event highlights, rhythmic edits, promotional storytelling, and campus cinematography. Drop a real MP4 file in public/assets/showreel.mp4 and set videoUrl to enable playback.',
};

export const CREATIVE_VIDEOS: CreativeVideo[] = [
  {
    id: 'vid-event-highlight',
    title: 'Annual Tech & Cultural Aftermovie',
    category: 'Event Highlights',
    duration: '01:45',
    thumbnail: '/placeholders/video-event.svg',
    videoUrl: '',
    description:
      'High-energy event recap capturing stage moments, crowd reactions, and behind-the-scenes energy with beat-synced transitions.',
    tools: ['CapCut', 'Flow AI'],
    featured: true,
  },
  {
    id: 'vid-promo',
    title: 'Campus Club Launch Teaser',
    category: 'Promotional Videos',
    duration: '00:48',
    thumbnail: '/placeholders/video-promo.svg',
    videoUrl: '',
    description:
      'Crisp promotional spot built for social announcement feeds with bold kinetic typography and fast pacing.',
    tools: ['CapCut', 'Canva'],
  },
  {
    id: 'vid-cinematic',
    title: 'Golden Hour Campus Frame Study',
    category: 'Cinematic Edits',
    duration: '01:12',
    thumbnail: '/placeholders/video-cinematic.svg',
    videoUrl: '',
    description:
      'Atmospheric color-graded visual piece exploring light, architecture, and slow-motion movement.',
    tools: ['CapCut'],
  },
  {
    id: 'vid-shortform',
    title: '60-Second Hackathon Sprint Reel',
    category: 'Short-form Videos',
    duration: '00:58',
    thumbnail: '/placeholders/video-short.svg',
    videoUrl: '',
    description:
      'Vertical-first short-form edit documenting late-night prototyping, team collaboration, and final pitch.',
    tools: ['CapCut', 'Canva'],
  },
  {
    id: 'vid-social',
    title: 'Department Symposium Promo Cut',
    category: 'Social Media Videos',
    duration: '00:35',
    thumbnail: '/placeholders/video-social.svg',
    videoUrl: '',
    description:
      'Square & vertical social media cut engineered for high retention in the first three seconds.',
    tools: ['Canva', 'CapCut'],
  },
  {
    id: 'vid-college',
    title: 'V.S.B. Engineering College Cultural Coverage',
    category: 'College Events',
    duration: '02:20',
    thumbnail: '/placeholders/video-college.svg',
    videoUrl: '',
    description:
      'Multi-moment coverage of performances, student coordinators, and stage production.',
    tools: ['CapCut', 'Flow AI'],
  },
];

export const CREATIVE_TOOLS = [
  {
    name: 'Adobe Premiere Pro',
    role: 'Long-Form Video Editing, Sequencing & Color Workflow',
  },
  {
    name: 'Adobe After Effects',
    role: 'Motion Graphics, Visual Effects & Kinetic Typography',
  },
  {
    name: 'CapCut',
    role: 'Short-Form Reels, Rhythmic Cuts & Fast Social Edits',
  },
  {
    name: 'Canva',
    role: 'YouTube Thumbnails & Social Media Visuals',
  },
  {
    name: 'Flow AI',
    role: 'AI-Assisted Visual Ideation & Creative Workflows',
  },
];
