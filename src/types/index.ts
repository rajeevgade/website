export type ProjectCategory =
  | "professional"
  | "public"
  | "client"
  | "building";

export type ProjectSectionVariant =
  | "default"
  | "architecture"
  | "workflow"
  | "metrics"
  | "media";

export type AbstractVisual =
  | "internal"
  | "mobile"
  | "etl"
  | "api";

export interface ProjectSection {
  title: string;
  content: string | string[];
  /** Optional rich rendering for case-study diagrams and metrics. */
  variant?: ProjectSectionVariant;
}

export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  organization?: string;
  roleLabel?: string;
  category: ProjectCategory;
  categoryLabel: string;
  description: string;
  /** Shorter SEO/OG description when the card summary should stay longer. */
  seoDescription?: string;
  tags: string[];
  featured?: boolean;
  liveUrl?: string;
  githubUrl?: string;
  abstractVisual?: AbstractVisual;
  /** Placeholder labels only — no image files referenced until assets exist. */
  mediaPlaceholders?: { id: string; label: string; alt: string }[];
  sections: ProjectSection[];
}

export interface SkillGroup {
  title: string;
  skills: string[];
}

export interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  current?: boolean;
  compact?: boolean;
}

export interface WhatIDoCard {
  title: string;
  description: string;
  icon: string;
}
