import type { Severity } from '@/lib/types';
import { cn } from '@/lib/utils';

const SEVERITY_LABEL: Record<Severity, string> = {
  info: 'Info',
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  critical: 'Critical',
};

const SEVERITY_COLOR: Record<Severity, string> = {
  info: 'text-severity-info border-severity-info/40 bg-severity-info/10',
  low: 'text-severity-low border-severity-low/40 bg-severity-low/10',
  medium: 'text-severity-medium border-severity-medium/40 bg-severity-medium/10',
  high: 'text-severity-high border-severity-high/40 bg-severity-high/10',
  critical: 'text-severity-critical border-severity-critical/40 bg-severity-critical/10',
};

export function SeverityTag({ severity, className }: { severity: Severity; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-2xs font-medium uppercase tracking-wide',
        SEVERITY_COLOR[severity],
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
      {SEVERITY_LABEL[severity]}
    </span>
  );
}
