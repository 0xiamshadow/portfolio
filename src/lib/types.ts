export type Severity = 'info' | 'low' | 'medium' | 'high' | 'critical';

/**
 * Shared shape for every markdown-backed content type (Project, Writeup,
 * and whatever real content type gets added next). New types extend this
 * instead of redeclaring title/summary/draft from scratch.
 */
export interface ContentBase {
  title: string;
  summary: string;
  draft?: boolean;
}

/** Fields every markdown entry gets once it's read off disk. */
export interface MarkdownMeta {
  slug: string;
  contentHtml: string;
}

export interface SiteConfig {
  name: string;
  role: string;
  location: string;
  tagline: string;
  heroEyebrow: string;
  heroDescription: string;
  email: string;
  github: string;
  linkedin: string;
  resumeFile: string;
  ledger: { label: string; value: string }[];
  seo: { title: string; description: string };
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  period: string;
  description: string;
  credentialUrl?: string;
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface ExperienceEntry {
  platform: string;
  headline: string;
  metric: string;
  description: string;
  tags: string[];
  profileUrl?: string;
}

export interface ToolEntry {
  name: string;
  use: string;
  category: string;
}

export interface ProjectFrontmatter extends ContentBase {
  stack: string[];
  category: string;
  github?: string;
  demo?: string;
  cover?: string;
}

export interface ProjectEntry extends ProjectFrontmatter, MarkdownMeta {}

export interface WriteupFrontmatter extends ContentBase {
  vulnClass: string;
  severity: Severity;
  source: string;
  date?: string;
}

export interface WriteupEntry extends WriteupFrontmatter, MarkdownMeta {}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export interface NavSection {
  href: string;
  label: string;
}
