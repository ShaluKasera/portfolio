import type { IconType } from "react-icons";

export type ProjectType = "website" | "app";

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  /** Used in the URL: /work/<slug> */
  slug: string;
  title: string;
  type: ProjectType;
  category: string;
  /** One sentence, shown on cards and in search results. */
  summary: string;
  cover: ProjectImage;
  /** Extra screenshots, shown lower on the case study. */
  gallery?: ProjectImage[];
  /** What the client needed. */
  goal: string;
  /** What you personally did. Left out of the page when empty. */
  role?: string;
  /** How the product answers the goal. */
  solution: string;
  highlights: string[];
  /** Real, checkable outcomes only. Left out of the page when empty. */
  results?: string[];
  stack: string[];
  /** Live site, App Store, Play Store… The first one is the main button. */
  links: ProjectLink[];
  /** Show on the home page. */
  featured?: boolean;
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  projectSlug: string;
}

export interface Service {
  title: string;
  description: string;
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: IconType;
}
