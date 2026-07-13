import { Section } from '@/components/ui/section';
import { LinkButton } from '@/components/ui/button';
import { ProjectsGrid } from './projects-grid';
import type { ProjectEntry } from '@/lib/types';

export function ProjectsPreview({ projects }: { projects: ProjectEntry[] }) {
  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      title="Projects"
      description="Each one is written up like a real deliverable: objective, method, findings, and what I'd do differently next time."
    >
      <ProjectsGrid projects={projects.slice(0, 3)} />
      <div className="mt-8">
        <LinkButton href="/projects" variant="outline" size="sm">
          View all projects
        </LinkButton>
      </div>
    </Section>
  );
}
