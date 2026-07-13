import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Github, ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { Chip } from '@/components/ui/card';
import { getProjectBySlug, getProjects } from '@/lib/content';
import { siteUrl } from '@/lib/site-url';

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `${siteUrl}/projects/${project.slug}` },
  };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  return (
    <Container className="py-16 sm:py-20">
      <Link href="/projects" className="mb-8 inline-flex items-center gap-2 text-[13px] text-paper-muted hover:text-signal">
        <ArrowLeft className="h-3.5 w-3.5" /> All projects
      </Link>

      <p className="mb-3 font-mono text-2xs uppercase tracking-[0.14em] text-signal">{project.category}</p>
      <h1 className="font-display text-3xl font-semibold tracking-tight text-paper sm:text-4xl">
        {project.title}
      </h1>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-paper-muted">{project.summary}</p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        {project.stack.map((s) => (
          <Chip key={s}>{s}</Chip>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-4">
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13px] text-paper hover:text-signal"
          >
            <Github className="h-4 w-4" /> Source on GitHub
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[13px] text-paper hover:text-signal"
          >
            <ArrowUpRight className="h-4 w-4" /> Live demo
          </a>
        )}
      </div>

      <div className="prose-console mt-12 border-t border-surface-border pt-10" dangerouslySetInnerHTML={{ __html: project.contentHtml }} />
    </Container>
  );
}
