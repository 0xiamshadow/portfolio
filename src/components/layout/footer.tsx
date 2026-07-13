import { Github, Linkedin, Mail } from 'lucide-react';
import { Container } from '@/components/ui/container';
import type { SiteConfig } from '@/lib/types';

export function Footer({ site }: { site: SiteConfig }) {
  return (
    <footer className="border-t border-surface-border py-10">
      <Container className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <p className="font-mono text-2xs text-paper-faint">
          © {new Date().getFullYear()} {site.name}. Built to be read by humans first.
        </p>
        <div className="flex items-center gap-5">
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="text-paper-muted transition-colors hover:text-signal"
          >
            <Github className="h-4 w-4" aria-hidden />
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="text-paper-muted transition-colors hover:text-signal"
          >
            <Linkedin className="h-4 w-4" aria-hidden />
          </a>
          <a
            href={`mailto:${site.email}`}
            aria-label="Send an email"
            className="text-paper-muted transition-colors hover:text-signal"
          >
            <Mail className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </Container>
    </footer>
  );
}
