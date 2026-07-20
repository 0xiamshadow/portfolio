'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, ShieldHalf } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { LinkButton } from '@/components/ui/button';

const LINKS = [
  { href: '/#about', label: 'About' },
  { href: '/#experience', label: 'Experience' },
  { href: '/projects', label: 'Projects' },
  { href: '/writeups', label: 'Writeups' },
  { href: '/#certifications', label: 'Certifications' },
  { href: '/#contact', label: 'Contact' },
];

export function Nav({ handle, resumeFile }: { handle: string; resumeFile: string }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-surface-border/80 bg-ink/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight text-paper">
          <ShieldHalf className="h-4 w-4 text-signal" aria-hidden />
          <span>{handle}</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-[13px] text-paper-muted transition-colors hover:text-paper"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <LinkButton href={resumeFile} variant="outline" size="sm">
            Resume
          </LinkButton>
        </div>

        <button
          className="text-paper md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {open && (
        <nav className="border-t border-surface-border bg-ink px-6 py-4 md:hidden" aria-label="Primary mobile">
          <ul className="flex flex-col gap-4">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-body text-sm text-paper-muted hover:text-paper"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={resumeFile} className="font-body text-sm text-signal">
                Download resume
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
