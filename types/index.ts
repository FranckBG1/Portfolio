export interface Project {
  id: string;
  title: string;
  context: string;
  contribution: string;
  result: string;
  context_en?: string;
  contribution_en?: string;
  result_en?: string;
  stack: string[];
  period?: string;
  professional?: boolean;
  screenshots?: string[];
  demoUrl?: string;
  videoUrl?: string;
  githubUrl?: string;
  previewImage?: string;
  featured: boolean;
  category: "web" | "mobile" | "backend" | "ai";
}

export interface TechGroup {
  label: string;
  icon: string;
  technologies: string[];
}

export interface Highlight {
  label: string;
  label_en?: string;
  value: string | number;
  suffix?: string;
  description: string;
  description_en?: string;
  icon: string;
  loop?: boolean;
}

export interface NewsEvent {
  id: string;
  title: string;
  title_en?: string;
  date: string;
  location: string;
  description: string;
  description_en?: string;
  result?: string;
  photos: string[];
  videos?: string[];
  label: "hackathon" | "forum" | "challenge" | "meetup" | "conference" | "certification" | "milestone";
}

export type NavItem = {
  label: string;
  href: string;
};
