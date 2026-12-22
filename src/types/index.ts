export type ProjectStatus =
  | 'concept'
  | 'research'
  | 'prototype'
  | 'in-development'
  | 'functional'
  | 'deployed'
  | 'archived';

export type ProjectDiscipline = 'AI' | 'Web' | 'Automation' | 'Language' | 'Product';

export type MediaMotif =
  | 'assistant'
  | 'marketplace'
  | 'streaming'
  | 'food'
  | 'language'
  | 'service';

export interface ProjectMedia {
  /** Placeholder media is drawn by the app and always labelled as pending. */
  kind: 'placeholder' | 'image';
  motif: MediaMotif;
  src?: string;
  alt: string;
  caption: string;
}

export interface CaseStudySection {
  heading: string;
  body: string[];
}

export interface Project {
  slug: string;
  index: string;
  name: string;
  tagline: string;
  category: string;
  disciplines: ProjectDiscipline[];
  status: ProjectStatus;
  statusNote: string;
  summary: string;
  problem: string;
  solution: string;
  implemented: string[];
  proposed: string[];
  stack: string[];
  media: ProjectMedia[];
  liveUrl?: string;
  repoUrl?: string;
  links?: { label: string; url: string }[];
  architecture?: string[];
  caseStudy: CaseStudySection[];
}

export type SkillLevel = 'practising' | 'exploring' | 'conceptual';

export interface Skill {
  name: string;
  level: SkillLevel;
  note: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  summary: string;
  skills: Skill[];
}

export type ExperimentStatus = 'concept' | 'in-progress' | 'exploring' | 'paused';

export interface Experiment {
  id: string;
  title: string;
  objective: string;
  description: string;
  technologies: string[];
  status: ExperimentStatus;
  findings: string[];
  related: string[];
  demoUrl?: string;
}

export type ArticleStatus = 'planned' | 'draft' | 'published' | 'external';

export interface Article {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  themes: string[];
  status: ArticleStatus;
  excerpt: string;
  outline: string[];
  body?: string[];
  readingTimeMinutes?: number;
  publishedAt?: string;
  externalUrl?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface Education {
  institution: string;
  degree: string;
  year: string;
  expectedGraduation: string;
}

export interface Availability {
  label: string;
  openToEmployment: boolean;
  openToCollaboration: boolean;
}

export interface SocialLink {
  label: string;
  handle: string;
  url: string;
}

export interface IdentityProfile {
  introLine: string;
  roles: string;
  duality: string;
  statement: string;
  supporting: string;
  creator: { label: string; tagline: string };
  engineer: { label: string; tagline: string };
  scrollCue: string;
  portrait: { src: string; alt: string };
  codeFragments: string[];
}

export interface Profile {
  brand: string;
  fullName: string;
  headline: string;
  roles: string[];
  coreStatement: string;
  heroStatement: string;
  introQuote: string;
  identity: IdentityProfile;
  siteUrl: string;
  email: string;
  github: SocialLink;
  linkedin: SocialLink;
  /** Optional. Rendered only when set, so no location is invented. */
  location: string;
  availability: Availability;
  education: Education;
  biography: string[];
  philosophy: { title: string; body: string }[];
  intersection: {
    nodes: { id: string; label: string; body: string }[];
    links: { from: string; to: string; body: string }[];
  };
  learningArc: { id: string; title: string; body: string; current?: boolean }[];
  contact: { headline: string; supporting: string };
  writing: {
    publication: string;
    title: string;
    byline: string;
    themes: string[];
    note: string;
  };
  seo: { title: string; description: string };
}
