export type Lang = "en" | "ar";
export type T = { en: string; ar: string };

export type ProjectStatus = "published" | "draft";

export interface Project {
  id: string;
  slug: string;
  name: T;
  category: string;
  tagline: T;
  description: T;
  features?: { en: string[]; ar: string[] } | undefined;
  tech: string[];
  role?: T | undefined;
  problem?: T | undefined;
  solution?: T | undefined;
  demo: string;
  github?: string | undefined;
  additionalLinks?: { label: string; url: string }[] | undefined;
  image: string;
  gallery?: string[] | undefined;
  videoUrl?: string | undefined;
  featured: boolean;
  orderIndex: number;
  status: ProjectStatus;
  createdAt?: string | undefined;
  updatedAt?: string | undefined;
}

export interface Category {
  id: string;
  slug: string;
  label: T;
  description?: T | undefined;
  orderIndex: number;
}

export interface Experience {
  id: string;
  date: T;
  role: T;
  org: T;
  text: T;
  highlight?: boolean | undefined;
  orderIndex: number;
}

export interface SkillGroup {
  id: string;
  group: T;
  items: string[];
  orderIndex: number;
}

export interface FactItem {
  k: T;
  v: T;
}

export interface ProfileData {
  fullName: T;
  roles: { en: string[]; ar: string[] };
  greetingPrefix: T;
  line1: T;
  line2: T;
  line3: T;
  intro: T;
  motto: T;
  location: T;
  storyTitle: { t1: T; t2: T; t3: T };
  storyParagraphs: { p1: T; p2: T };
  storyQuote: T;
  facts: FactItem[];
  email: string;
  phone: string;
  whatsapp: string;
  github: string;
  linkedin: string;
  portraitUrl: string;
  studioUrl: string;
}

export interface SiteSettings {
  siteTitle: string;
  seoDescription: string;
  author: string;
  themeColor: string;
  adminPasscodeHash?: string | undefined;
}
