export type Severity = 'info' | 'low' | 'medium' | 'high' | 'critical';

export interface SiteConfig {
  name: string;
  handle: string;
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

export interface ProjectFrontmatter {
  title: string;
  summary: string;
  stack: string[];
  category: string;
  github?: string;
  demo?: string;
  cover?: string;
  draft?: boolean;
}

export interface ProjectEntry extends ProjectFrontmatter {
  slug: string;
  contentHtml: string;
}

export interface WriteupFrontmatter {
  title: string;
  summary: string;
  vulnClass: string;
  severity: Severity;
  source: string;
  date?: string;
  draft?: boolean;
}

export interface WriteupEntry extends WriteupFrontmatter {
  slug: string;
  contentHtml: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}
