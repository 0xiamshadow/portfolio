import { Section } from '@/components/ui/section';
import { Chip } from '@/components/ui/card';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';
import type { SkillGroup } from '@/lib/types';

export function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <Section
      id="skills"
      eyebrow="Toolset"
      title="Skills"
      description="Grouped the way a scope document would group them — by domain, not by how impressive each line sounds."
    >
      <RevealGroup className="grid gap-6 sm:grid-cols-2">
        {groups.map((group) => (
          <RevealItem key={group.category}>
            <div className="rounded-md border border-surface-border bg-surface p-5">
              <h3 className="mb-3 font-display text-sm font-semibold text-paper">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Chip key={item}>{item}</Chip>
                ))}
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
