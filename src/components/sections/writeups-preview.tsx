import { Section } from '@/components/ui/section';
import { LinkButton } from '@/components/ui/button';
import { WriteupsList } from './writeups-list';
import type { WriteupEntry } from '@/lib/types';

export function WriteupsPreview({ writeups }: { writeups: WriteupEntry[] }) {
  return (
    <Section
      id="writeups"
      eyebrow="Writeups"
      title="Notes from the lab"
      description="Tagged by vulnerability-class severity — the same taxonomy a real finding would ship with."
    >
      <WriteupsList writeups={writeups.slice(0, 4)} />
      <div className="mt-8">
        <LinkButton href="/writeups" variant="outline" size="sm">
          View all writeups
        </LinkButton>
      </div>
    </Section>
  );
}
