import { Section } from '@/components/ui/section';
import { Reveal } from '@/components/ui/reveal';

export function About({ eyebrow, contentHtml }: { eyebrow: string; contentHtml: string }) {
  return (
    <Section id="about" eyebrow={eyebrow} title="About">
      <Reveal>
        <div className="prose-console" dangerouslySetInnerHTML={{ __html: contentHtml }} />
      </Reveal>
    </Section>
  );
}
