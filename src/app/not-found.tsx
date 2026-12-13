import { ButtonLink } from "@/components/ui/Button";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Section";
import { ContentProvider } from "@/components/content/ContentProvider";
import { getContent } from "@/lib/content";

export default async function NotFound() {
  const content = await getContent();
  return (
    <ContentProvider value={content}>
    <Header />
    <main id="main" className="flex-1">
    <section className="relative overflow-hidden bg-navy-900 py-32 text-center text-white">
      <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative">
        <p className="font-display text-7xl font-extrabold text-brand-400">404</p>
        <h1 className="mt-4 text-3xl font-bold text-white">This page took a wrong turn.</h1>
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
    </main>
    <Footer content={content} />
    </ContentProvider>
  );
}
