export type PhotoCategory =
  | 'All'
  | 'Event Cinematography'
  | 'Portraits'
  | 'Campus Photography'
  | 'Behind-the-Scenes';

export interface PhotoItem {
  id: string;
  title: string;
  category: Exclude<PhotoCategory, 'All'>;
  imageUrl: string;
  caption: string;
  aspect: 'wide' | 'tall' | 'standard';
}

export const PHOTO_CATEGORIES: PhotoCategory[] = [
  'All',
  'Event Cinematography',
  'Portraits',
  'Campus Photography',
  'Behind-the-Scenes',
];

export const PHOTOGRAPHY: PhotoItem[] = [
  {
    id: 'photo-01',
    title: 'Main Stage Spotlight',
    category: 'Event Cinematography',
    imageUrl: '/placeholders/photo-01.svg',
    caption: 'Stage lighting and crowd atmosphere captured during evening cultural performances.',
    aspect: 'wide',
  },
  {
    id: 'photo-02',
    title: 'Natural Light Portrait Study',
    category: 'Portraits',
    imageUrl: '/placeholders/photo-02.svg',
    caption: 'Minimalist portrait framing with soft directional window light.',
    aspect: 'tall',
  },
  {
    id: 'photo-03',
    title: 'Morning Geometry on Campus',
    category: 'Campus Photography',
    imageUrl: '/placeholders/photo-03.svg',
    caption: 'Architectural lines and morning shadows across the college courtyard.',
    aspect: 'standard',
  },
  {
    id: 'photo-04',
    title: 'Rigging & Pre-Show Prep',
    category: 'Behind-the-Scenes',
    imageUrl: '/placeholders/photo-04.svg',
    caption: 'Digital team coordinating camera angles and audio cues before doors open.',
    aspect: 'standard',
  },
  {
    id: 'photo-05',
    title: 'Auditorium Wide Frame',
    category: 'Event Cinematography',
    imageUrl: '/placeholders/photo-05.svg',
    caption: 'Wide-angle composition balancing speaker presence and audience scale.',
    aspect: 'wide',
  },
  {
    id: 'photo-06',
    title: 'Edit Bay Late Night',
    category: 'Behind-the-Scenes',
    imageUrl: '/placeholders/photo-06.svg',
    caption: 'Color grading and timeline assembly immediately following event wrap.',
    aspect: 'tall',
  },
];
