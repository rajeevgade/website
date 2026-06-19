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
  period: string;
  highlights: string[];
}

export interface WhatIDoCard {
  title: string;
  description: string;
  icon: string;
}
