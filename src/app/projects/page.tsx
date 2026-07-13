import type { Metadata } from 'next';
import { Container } from '@/components/ui/container';
import { ProjectsGrid } from '@/components/sections/projects-grid';
import { getProjects } from '@/lib/content';
import { siteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Security and Python projects, each written up like a real engagement deliverable.',
  alternates: { canonical: `${siteUrl}/projects` },
};

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <Container className="py-16 sm:py-20">
      <div className="mb-12 max-w-2xl">
        <p className="mb-3 font-mono text-2xs uppercase tracking-[0.14em] text-signal">All projects</p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-paper">Projects</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-paper-muted">
          Objective, method, findings, and what I&apos;d change next time — the same structure I&apos;d use in a
          client-facing report.
        </p>
      </div>
      <ProjectsGrid projects={projects} />
    </Container>
  );
}
