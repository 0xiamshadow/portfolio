import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Github } from 'lucide-react';
import { Chip } from '@/components/ui/card';
import { Reveal } from '@/components/ui/reveal';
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

export function ProjectCard({ project, index = 0 }: { project: ProjectEntry; index?: number }) {
  const hasFooterLinks = Boolean(project.github || project.demo);

  return (
    <Reveal delay={index * 0.05}>
      <article className="group flex h-full flex-col overflow-hidden rounded-md border border-surface-border bg-surface transition-colors hover:border-signal/30">
        <Link href={`/projects/${project.slug}`}>
          <ProjectCover category={project.category} cover={project.cover} title={project.title} />
        </Link>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-[15px] font-semibold text-paper">
            <Link href={`/projects/${project.slug}`} className="hover:text-signal">
              {project.title}
            </Link>
          </h3>
          <p className="mt-2 text-[14px] leading-relaxed text-paper-muted">{project.summary}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>

          {hasFooterLinks && (
            <div className="mt-5 flex items-center gap-5 border-t border-surface-border pt-4">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-paper-muted hover:text-signal"
                >
                  <Github className="h-3.5 w-3.5" />
                  Continue on GitHub
                  <ArrowUpRight className="h-3 w-3 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-paper-muted hover:text-signal"
                >
                  Live demo
                  <ArrowUpRight className="h-3 w-3 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                </a>
              )}
            </div>
          )}
        </div>
      </article>
    </Reveal>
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
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, i) => (
        <ProjectCard key={project.slug} project={project} index={i} />
      ))}
    </div>
  );
}
