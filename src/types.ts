export type PageRoute =
  | 'home'
  | 'homes'
  | 'retirement'
  | 'community'
  | 'story'
  | 'accessibility';

export type ColorMode = 'heritage-blue' | 'ivory' | 'hc-light' | 'hc-dark' | 'sepia';

export type LayoutMode = 'editorial' | 'easy-read' | 'calm' | 'grid';

export type ComfortProfile =
  | 'default'
  | 'low-vision'
  | 'dyslexia'
  | 'dementia-calm'
  | 'custom';

export type CareType = 'Residential' | 'Nursing' | 'Dementia' | 'Respite';

export interface AccessibilitySettings {
  fontScale: number; // 100 to 200
  layoutMode: LayoutMode;
  colorMode: ColorMode;
  relaxedSpacing: boolean;
  reducedMotion: boolean;
  readableFont: boolean; // Atkinson Hyperlegible
  readingRuler: boolean; // Focus reading mask/ruler
  highlightLinks: boolean; // Extra link/button clarity
  ambientLight: boolean; // Subtle golden-hour light & growth rings motif
  speechRate: number; // 0.8 | 1.0 | 1.2
  activeProfile: ComfortProfile;
}

export interface CareHome {
  id: string;
  name: string;
  town: string;
  region: string;
  postcode: string;
  rating: string;
  reviewCount: number;
  cqcStatus: 'Outstanding' | 'Good';
  careTypes: CareType[];
  suitesAvailable: number;
  image: string;
  imageAlt: string;
  description: string;
  highlights: string[];
  managerName: string;
  phone: string;
  weeklyFrom: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  relation: string;
  homeName: string;
  careType: CareType;
  score: string;
  date: string;
}

export interface FilmChapter {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  durationSeconds: number;
  image: string;
  imageAlt: string;
  caption: string;
}

export interface RetirementResidence {
  id: string;
  title: string;
  category: 'Independent Apartments' | 'Assisted Living' | 'Retirement Villages';
  location: string;
  priceFrom: string;
  summary: string;
  amenities: string[];
  image: string;
  imageAlt: string;
}

export interface CommunityProgram {
  id: string;
  title: string;
  schedule: string;
  audience: string;
  summary: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}
