import Link from 'next/link';
import { SeverityTag } from '@/components/ui/severity-tag';
import { Chip } from '@/components/ui/card';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';
import type { WriteupEntry } from '@/lib/types';

export function WriteupRow({ writeup }: { writeup: WriteupEntry }) {
  return (
    <RevealItem>
      <Link
        href={`/writeups/${writeup.slug}`}
        className="group flex flex-col gap-3 border-b border-surface-border py-6 sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <SeverityTag severity={writeup.severity} />
            <Chip>{writeup.vulnClass}</Chip>
            <span className="font-mono text-2xs text-paper-faint">{writeup.source}</span>
          </div>
          <h3 className="font-display text-[16px] font-semibold text-paper group-hover:text-signal">
            {writeup.title}
          </h3>
          <p className="mt-1 max-w-2xl text-[14px] leading-relaxed text-paper-muted">{writeup.summary}</p>
        </div>
        {writeup.date && (
          <span className="shrink-0 font-mono text-2xs text-paper-faint">
            {new Date(writeup.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
          </span>
        )}
      </Link>
    </RevealItem>
  );
}

export function WriteupsList({ writeups }: { writeups: WriteupEntry[] }) {
  if (writeups.length === 0) {
    return (
      <p className="rounded-md border border-dashed border-surface-border p-8 text-center text-[14px] text-paper-faint">
        No published writeups yet.
      </p>
    );
  }
  return (
    <RevealGroup stagger={0.04}>
      {writeups.map((w) => (
        <WriteupRow key={w.slug} writeup={w} />
      ))}
    </RevealGroup>
  );
}
