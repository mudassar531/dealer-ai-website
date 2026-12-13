import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-32 text-center text-white">
      <div className="absolute inset-0 bg-grid mask-fade-y" aria-hidden="true" />
      <Container className="relative">
        <p className="font-display text-7xl font-extrabold text-brand-400">404</p>
        <h1 className="mt-4 text-3xl font-bold">This page took a wrong turn.</h1>
        <p className="mt-3 text-slate-300">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <div className="mt-8 flex justify-center gap-3">
          <ButtonLink href="/" variant="light">
            Back to home
          </ButtonLink>
          <ButtonLink href="/contact" variant="outlineLight">
            Contact us
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
