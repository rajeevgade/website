export type ProjectCategory =
  | "professional"
  | "public"
  | "client"
  | "building";

export interface ProjectSection {
  title: string;
  content: string | string[];
}

export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  category: ProjectCategory;
  categoryLabel: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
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
