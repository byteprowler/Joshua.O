export type ProjectCategory = 'Industrial' | 'Editorial' | 'Commerce';

export type ExhibitionLens = 'editorial' | 'kinetic' | 'midnight';

export interface PreviewVideoConfig {
  /** Optional compressed MP4 stream supplied for preview */
  mp4?: string;
  /** Optional compressed WebM stream supplied for preview */
  webm?: string;
  /** Static poster frame shown before hover/focus/tap or under reduced motion */
  poster: string;
  /** Optional WebVTT captions track URL */
  captions?: string;
  /** Accessible description of what the recording demonstrates */
  ariaLabel: string;
}

export interface CaseStudySection {
  overview: string;
  objective: string;
  approach: string;
  challengesAndSolutions: Array<{
    challenge: string;
    solution: string;
  }>;
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  indexNumber: string;
  slug: string;
  title: string;
  japaneseTag: string;
  category: ProjectCategory;
  year: string;
  role: string;
  description: string;
  stack: string[];
  thumbnail: string;
  thumbnailAlt: string;
  previewVideo?: PreviewVideoConfig;
  liveUrl: string;
  repositoryUrl?: string;
  atmosphere: {
    surface: string;
    accent: string;
    ink: string;
    gradientClass: string;
  };
  layoutVariant: 'monolith' | 'split-midnight' | 'broadsheet';
  caseStudy: CaseStudySection;
}

export interface NavigationChapter {
  index: string;
  id: string;
  label: string;
  japaneseLabel: string;
  synopsis: string;
  previewImage?: string;
}

export interface CapabilityGroup {
  index: string;
  title: string;
  japaneseSub: string;
  summary: string;
  principles: string[];
  stack: string[];
}
