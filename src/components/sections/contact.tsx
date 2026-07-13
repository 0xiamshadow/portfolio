import { Mail, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import { Section } from '@/components/ui/section';
import { LinkButton } from '@/components/ui/button';
import type { SiteConfig } from '@/lib/types';

export function Contact({ site }: { site: SiteConfig }) {
  const links = [
    { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: Mail },
    { label: 'LinkedIn', value: site.linkedin.replace('https://', ''), href: site.linkedin, icon: Linkedin },
    { label: 'GitHub', value: site.github.replace('https://', ''), href: site.github, icon: Github },
  ];

  return (
    <Section
      id="contact"
      eyebrow="Get in touch"
      title="Let's talk"
      description="Open to full-time roles and internships in offensive security. Email is the fastest way to reach me."
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('http') ? '_blank' : undefined}
            rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            className="group flex items-center justify-between rounded-md border border-surface-border bg-surface p-5 transition-colors hover:border-signal/30"
          >
            <div className="flex items-center gap-3">
              <link.icon className="h-4 w-4 text-signal" aria-hidden />
              <div>
                <p className="font-mono text-2xs uppercase tracking-wide text-paper-faint">{link.label}</p>
                <p className="text-[13px] text-paper">{link.value}</p>
              </div>
            </div>
            <ArrowUpRight
              className="h-4 w-4 text-paper-faint transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden
            />
          </a>
        ))}
      </div>
      <div className="mt-8">
        <LinkButton href={`mailto:${site.email}`} variant="primary">
          Send an email
        </LinkButton>
      </div>
    </Section>
  );
}
