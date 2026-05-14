/**
 * src/types/index.ts
 * Centralized TypeScript definitions for the Open Arsenal Website.
 */

// ─── Navigation & Site Structure ───

export interface NavItem {
  title: string;
  url?: string;
  items?: NavItem[];
  class?: string;
}

export interface SectionContent {
  image_path: string;
  alt?: string;
  title: string;
  excerpt: string;
  url?: string;
  btn_label?: string;
}

// ─── Prometheus Flame Program ───

export interface HookQuestion {
  question: string;
  answer: string;
  /** SVG path data for the icon (viewBox: 0 0 24 24) */
  iconPaths: string[];
}

export interface TimelineTrial {
  date: string;
  /** Supports inline HTML (e.g. anchor tags) */
  title: string;
  description: string;
  url?: string;
  outcomes?: string[];
  status: "highlight" | "deemphasize" | string;
}

export interface FaqItem {
  q: string;
  /** Supports inline HTML (e.g. anchor tags with class="inline-link") */
  a: string;
}

export interface MechanicItem {
  icon: "FileCheckIcon" | "ArrowUpIcon" | "DollarCircleIcon" | string;
  title: string;
  description: string;
}

export interface ParticipantStep {
  number: string | number;
  title: string;
  description: string;
}

export interface NewsItem {
  category: string;
  title: string;
  url: string;
  date: string;
  periodical: string;
  periodicalUrl: string;
  imageUrl: string;
  imageAlt: string;
  tags: string[];
  summary: string[];
}

// ─── Component Props ───

export interface TOCLink {
  href: string;
  label: string;
}
