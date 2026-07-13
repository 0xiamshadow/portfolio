'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Menu, X, ShieldHalf } from 'lucide-react';
import { Container } from '@/components/ui/container';
import { LinkButton } from '@/components/ui/button';
import type { NavSection } from '@/lib/types';

interface NavProps {
  resumeFile: string;
  links: NavSection[];
}

export function Nav({ resumeFile, links }: NavProps) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpen = useRef(false);

  // Focus management: opening the mobile menu should move focus into it,
  // closing it should return focus to the toggle button that opened it.
  // Neither happened before — keyboard/screen-reader users lost their
  // place in the page on every open/close.
  useEffect(() => {
    if (open) {
      firstLinkRef.current?.focus();
    } else if (wasOpen.current) {
      toggleRef.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-surface-border/80 bg-ink/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-display text-sm font-semibold tracking-tight text-paper">
          <ShieldHalf className="h-4 w-4 text-signal" aria-hidden />
          <span>Ahmad Hussain</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {links.map((link) => (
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
          ref={toggleRef}
          className="text-paper md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
        </button>
      </Container>

      {open && (
        <nav id="mobile-nav" className="border-t border-surface-border bg-ink px-6 py-4 md:hidden" aria-label="Primary mobile">
          <ul className="flex flex-col gap-4">
            {links.map((link, i) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  ref={i === 0 ? firstLinkRef : undefined}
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
