export type Lang = 'pt' | 'en';

export interface Localized<T = string> {
  pt: T;
  en: T;
}

export type ProjectStatus = 'active' | 'finished' | 'paused';
export type ProjectScope = 'internal' | 'external';

export interface ProjectItem {
  id: string;
  name: string;
  codeName?: string;
  status: ProjectStatus;
  scope: ProjectScope;
  featured?: boolean;
  year: string;
  partner?: string;
  domain: Localized;
  tagline: Localized;
  summary: Localized;
  technicalDetails: Localized<string[]>;
  stack?: string[];
  standards?: string;
  milestone?: Localized;
  githubUrl?: string;
  image?: string;
  imageAlt?: Localized;
  /** `contain` shows the whole picture: for charts and maps, whose labels must not be cut. */
  imageFit?: 'cover' | 'contain';
}

export interface ServiceItem {
  id: string;
  icon: 'balloon' | 'radio' | 'chart' | 'wrench';
  title: Localized;
  summary: Localized;
  deliverables: Localized<string[]>;
}

export interface TimelineItem {
  year: string;
  title: Localized;
  description: Localized;
}

export interface DepartmentItem {
  id: string;
  name: Localized;
  short: string;
  description: Localized;
  focus: Localized<string[]>;
}

export interface DocumentItem {
  id: string;
  title: Localized;
  category: Localized;
  description: Localized;
  href: string;
  updated: string;
}

export interface NewsletterItem {
  id: string;
  label: Localized;
  period: string;
  href: string;
}

export interface PressItem {
  id: string;
  year: string;
  outlet: string;
  title: Localized;
  summary: Localized;
  url: string;
}

export interface TestimonialItem {
  id: string;
  quote: Localized;
  author: string;
  role: Localized;
  org: string;
  type: 'client' | 'alumni';
}

export interface PartnerItem {
  id: string;
  name: string;
  role: Localized;
  logo?: string;
  url?: string;
}

export interface FaqItem {
  q: Localized;
  a: Localized;
}
