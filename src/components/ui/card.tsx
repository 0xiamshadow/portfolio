import { cn } from '@/lib/utils';
import type { HTMLAttributes } from 'react';

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-md border border-surface-border bg-surface p-6 shadow-panel transition-[color,background-color,border-color,box-shadow,transform] duration-200 hover:border-signal/30 hover:bg-surface-hover motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-panel-hover',
        className
      )}
      {...props}
    />
  );
}

export function Chip({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-sm border border-surface-border bg-ink-soft px-2 py-0.5 font-mono text-2xs text-paper-muted',
        className
      )}
      {...props}
    />
  );
}
