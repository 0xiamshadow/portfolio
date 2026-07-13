import { Container } from '@/components/ui/container';
import { LinkButton } from '@/components/ui/button';

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="font-mono text-2xs uppercase tracking-[0.14em] text-signal">404 / Not Found</p>
      <h1 className="mt-4 font-display text-3xl font-semibold text-paper">Nothing scoped at this path.</h1>
      <p className="mt-3 max-w-md text-[14px] text-paper-muted">
        The page you&apos;re looking for doesn&apos;t exist, or the entry hasn&apos;t been published yet.
      </p>
      <LinkButton href="/" variant="outline" className="mt-6">
        Back to home
      </LinkButton>
    </Container>
  );
}
