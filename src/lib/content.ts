import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkHtml from 'remark-html';
import type {
  Certification,
  EducationEntry,
  ExperienceEntry,
  NavSection,
  ProjectEntry,
  ProjectFrontmatter,
  SiteConfig,
  SkillGroup,
  Testimonial,
  ToolEntry,
  WriteupEntry,
  WriteupFrontmatter,
} from './types';

const CONTENT_DIR = path.join(process.cwd(), 'content');

// Draft entries are visible in local development so you can preview them,
// but excluded from production builds until you flip `draft: false` in the
// CMS. See docs/CMS_GUIDE.md.
const SHOW_DRAFTS = process.env.NODE_ENV !== 'production';

function readJson<T>(file: string): T {
  const filePath = path.join(CONTENT_DIR, file);
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw) as T;
}

function markdownToHtml(markdown: string): string {
  const result = remark().use(remarkGfm).use(remarkHtml, { sanitize: false }).processSync(markdown);
  return result.toString();
}

function readMarkdownCollection<TFrontmatter extends { draft?: boolean }>(
  dir: string
): { slug: string; frontmatter: TFrontmatter; contentHtml: string }[] {
  const dirPath = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(dirPath)) return [];

  const files = fs.readdirSync(dirPath).filter((f) => f.endsWith('.md'));

  const entries = files.map((filename) => {
    const raw = fs.readFileSync(path.join(dirPath, filename), 'utf-8');
    const { data, content } = matter(raw);
    const frontmatter = data as TFrontmatter;
    return {
      slug: filename.replace(/\.md$/, ''),
      frontmatter,
      contentHtml: markdownToHtml(content),
    };
  });

  return entries.filter((e) => SHOW_DRAFTS || !e.frontmatter.draft);
}

export function getSiteConfig(): SiteConfig {
  return readJson<SiteConfig>('site.json');
}

export function getSkills(): SkillGroup[] {
  return readJson<{ groups: SkillGroup[] }>('skills.json').groups;
}

export function getCertifications(): Certification[] {
  return readJson<{ items: Certification[] }>('certifications.json').items;
}

export function getEducation(): EducationEntry[] {
  return readJson<{ items: EducationEntry[] }>('education.json').items;
}

export function getExperience(): ExperienceEntry[] {
  return readJson<{ items: ExperienceEntry[] }>('experience.json').items;
}

export function getTools(): ToolEntry[] {
  return readJson<{ items: ToolEntry[] }>('tools.json').items;
}

export function getAboutMarkdown(): { title: string; eyebrow: string; contentHtml: string } {
  const filePath = path.join(CONTENT_DIR, 'about.md');
  const raw = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(raw);
  return {
    title: (data.title as string) ?? 'About',
    eyebrow: (data.eyebrow as string) ?? '',
    contentHtml: markdownToHtml(content),
  };
}

export function getProjects(): ProjectEntry[] {
  const entries = readMarkdownCollection<ProjectFrontmatter>('projects');
  return entries.map((e) => ({ ...e.frontmatter, slug: e.slug, contentHtml: e.contentHtml }));
}

export function getProjectBySlug(slug: string): ProjectEntry | null {
  const all = getProjects();
  return all.find((p) => p.slug === slug) ?? null;
}

export function getWriteups(): WriteupEntry[] {
  const entries = readMarkdownCollection<WriteupFrontmatter>('writeups');
  const mapped = entries.map((e) => ({ ...e.frontmatter, slug: e.slug, contentHtml: e.contentHtml }));
  return mapped.sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''));
}

export function getWriteupBySlug(slug: string): WriteupEntry | null {
  const all = getWriteups();
  return all.find((w) => w.slug === slug) ?? null;
}

export function getTestimonials(): Testimonial[] {
  const dirPath = path.join(CONTENT_DIR, 'testimonials');
  if (!fs.existsSync(dirPath)) return [];
  const files = fs.readdirSync(dirPath).filter((f) => f.endsWith('.json'));
  return files.map((f) => readJson<Testimonial>(path.join('testimonials', f)));
}

/**
 * Primary nav, computed from what's actually published rather than a
 * static list. A section only appears once there's real content behind
 * it — an empty "Projects" or "Writeups" link is a trust problem, not
 * a cosmetic one, so this isn't optional per-section.
 *
 * About/Contact are identity sections backed by site.json, which always
 * has content, so they're unconditional.
 */
export function getAvailableNavSections(): NavSection[] {
  const sections: NavSection[] = [{ href: '/#about', label: 'About' }];

  if (getExperience().length > 0) {
    sections.push({ href: '/#experience', label: 'Experience' });
  }
  if (getProjects().length > 0) {
    sections.push({ href: '/projects', label: 'Projects' });
  }
  if (getWriteups().length > 0) {
    sections.push({ href: '/writeups', label: 'Writeups' });
  }
  if (getCertifications().length > 0) {
    sections.push({ href: '/#certifications', label: 'Certifications' });
  }

  sections.push({ href: '/#contact', label: 'Contact' });

  return sections;
}
