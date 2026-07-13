import { Section } from '@/components/ui/section';
import { Card } from '@/components/ui/card';
import { RevealGroup, RevealItem } from '@/components/ui/reveal';
import { BadgeCheck, ExternalLink } from 'lucide-react';
import type { Certification } from '@/lib/types';

export function Certifications({ items }: { items: Certification[] }) {
  if (items.length === 0) return null;

  return (
    <Section id="certifications" eyebrow="Verified" title="Certifications">
      <RevealGroup className="grid gap-5 sm:grid-cols-2">
        {items.map((cert) => (
          <RevealItem key={cert.name}>
            <Card>
              <div className="flex items-start gap-3">
                <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-signal" aria-hidden />
                <div>
                  <h3 className="font-display text-[15px] font-semibold text-paper">{cert.name}</h3>
                  <p className="mt-1 font-mono text-2xs uppercase tracking-wide text-paper-faint">
                    {cert.issuer} · {cert.period}
                  </p>
                  <p className="mt-3 text-[14px] leading-relaxed text-paper-muted">{cert.description}</p>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-[13px] text-signal hover:underline"
                    >
                      Verify credential
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  )}
                </div>
              </div>
            </Card>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
