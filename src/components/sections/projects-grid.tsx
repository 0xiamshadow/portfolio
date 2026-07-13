import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Github } from 'lucide-react';
import { Chip } from '@/components/ui/card';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';
import type { ProjectEntry } from '@/lib/types';

function ProjectCover({ category, cover, title }: { category: string; cover?: string; title: string }) {
  if (cover) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-md border-b border-surface-border">
        <Image src={cover} alt={`${title} screenshot`} fill className="object-cover" />
      </div>
    );
  }
  return (
    <div
      className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-t-md border-b border-surface-border bg-ink-soft"
      style={{
        backgroundImage:
          'linear-gradient(var(--surface-border) 1px, transparent 1px), linear-gradient(90deg, var(--surface-border) 1px, transparent 1px)',
        backgroundSize: '18px 18px',
      }}
    >
      <span className="rounded-sm border border-surface-border bg-ink/70 px-3 py-1 font-mono text-2xs uppercase tracking-wide text-paper-faint">
        {category}
      </span>
    </div>
  );
}

export function ProjectCard({ project }: { project: ProjectEntry }) {
  return (
    <RevealItem
      as="article"
      className="group overflow-hidden rounded-md border border-surface-border bg-surface transition-[color,background-color,border-color,box-shadow,transform] duration-200 hover:border-signal/30 motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-panel-hover"
    >
      <Link href={`/projects/${project.slug}`}>
        <ProjectCover category={project.category} cover={project.cover} title={project.title} />
      </Link>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-[15px] font-semibold text-paper">
            <Link href={`/projects/${project.slug}`} className="hover:text-signal">
              {project.title}
            </Link>
          </h3>
          <div className="flex shrink-0 items-center gap-3 pt-0.5">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="View on GitHub">
                <Github className="h-4 w-4 text-paper-muted hover:text-signal" aria-hidden />
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label="View live demo">
                <ArrowUpRight className="h-4 w-4 text-paper-muted hover:text-signal" aria-hidden />
              </a>
            )}
          </div>
        </div>
        <p className="mt-2 text-[14px] leading-relaxed text-paper-muted">{project.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
      </div>
    </RevealItem>
  );
}

export function ProjectsGrid({ projects }: { projects: ProjectEntry[] }) {
  if (projects.length === 0) {
    return (
      <p className="rounded-md border border-dashed border-surface-border p-8 text-center text-[14px] text-paper-faint">
        No published projects yet — check back soon, or see draft entries in local development.
      </p>
    );
  }
  return (
    <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </RevealGroup>
  );
}
