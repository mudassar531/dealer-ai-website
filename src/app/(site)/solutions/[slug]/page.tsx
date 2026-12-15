import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, PlayCircle, ShieldCheck, XCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { Mockup } from "@/components/mockups/ProductMockups";
import { Tilt } from "@/components/ui/Tilt";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { Testimonials } from "@/components/sections/Testimonials";
import { getContent } from "@/lib/content";
import { ctaLabels } from "@/lib/content-schema";
import { getSolution, solutions } from "@/data/solutions";

/**
 * Everything on a solution page comes from its slug, so there is no shared App Shell worth
 * prefetching across links. Let the segment block (each page is still prerendered statically).
 * See node_modules/next/dist/docs/messages/instant-shell-url-data.md.
 */
export const instant = false;

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/solutions/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) return {};
  return {
    title: `${s.name} for Car Dealerships`,
    description: s.subhead,
    alternates: { canonical: `/solutions/${s.slug}` },
  };
}

export default async function SolutionPage({ params }: PageProps<"/solutions/[slug]">) {
  const { slug } = await params;
  const s = getSolution(slug);
  if (!s) notFound();

  const content = await getContent();
  const primaryCta = ctaLabels(content);
  const others = solutions.filter((x) => x.slug !== s.slug);
  const demoHref = s.mockup === "chat" ? "/demo#chat" : "/demo#voice";

  return (
    <>
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative grid grid-cols-1 items-center gap-12 py-16 sm:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="flex items-center gap-2 font-display text-[15px] font-semibold text-brand-400">
              <Icon name={s.icon} className="h-4 w-4" /> {s.name}
            </p>
            <h1 className="mt-4 text-4xl leading-[1.06] font-bold text-white sm:text-5xl">{s.headline}</h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">{s.subhead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={primaryCta.href} size="lg">
                {primaryCta.label}
              </ButtonLink>
              <ButtonLink href={demoHref} variant="outlineLight" size="lg">
                <PlayCircle className="h-5 w-5" /> Try the demo
              </ButtonLink>
            </div>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <Tilt max={4}>
              <Mockup kind={s.mockup} />
            </Tilt>
          </div>
        </Container>
      </section>

      {/* Before and after */}
      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[24px] bg-navy-900/10 ring-1 ring-navy-900/10 lg:grid-cols-2">
          <div className="bg-white p-8 sm:p-10">
            <p className="font-display text-lg font-semibold text-rose-700">Without it</p>
            <ul className="mt-5 space-y-4">
              {s.pains.map((p) => (
                <li key={p} className="flex gap-3 text-[16px] text-slate-700">
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" /> {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-brand-50 p-8 sm:p-10">
            <p className="font-display text-lg font-semibold text-brand-800">With {s.name}</p>
            <ul className="mt-5 space-y-4">
              {s.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-[16px] text-navy-800">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" /> {o}
                </li>
              ))}
            </ul>
          </div>
          </div>
        </Container>
      </section>

      {/* Features */}
      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <SectionHeading title={`What ${s.name} does for your store`} />
          <div className="mt-12 grid gap-x-10 gap-y-10 border-t-2 border-navy-900 pt-10 sm:grid-cols-2 lg:grid-cols-3">
            {s.features.map((f) => (
              <div key={f.title} className="pop -m-5 rounded-2xl p-5 hover:bg-white">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-brand-400">
                  <Icon name={f.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 text-xl font-bold">{f.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-slate-600">{f.body}</p>
              </div>
            ))}
          </div>
          {s.note && (
            <p className="mt-12 flex max-w-2xl items-center gap-2 text-[15px] font-medium text-slate-700">
              <ShieldCheck className="h-5 w-5 shrink-0 text-brand-600" /> {s.note}
            </p>
          )}
        </Container>
      </section>

      {/* Setup steps */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <SectionHeading title="How your engineers set it up" subtitle={`Part of your ${content.trial.days}-day free trial, done with you one-on-one.`} />
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {s.steps.map((st, i) => (
              <li key={st.title} className="border-t-2 border-navy-900/10 pt-6">
                <span className="font-display text-sm font-semibold text-brand-700">Step {i + 1}</span>
                <h3 className="mt-1 text-xl font-bold">{st.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-slate-600">{st.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <Testimonials className="bg-paper" />

      <Faq items={s.faqs} title={`${s.name}: common questions`} />

      {/* Related */}
      <section className="bg-white py-20">
        <Container>
          <h2 className="text-2xl font-bold sm:text-3xl">Works even better together</h2>
          <div className="mt-8 grid grid-cols-1 divide-y divide-navy-900/10 border-y border-navy-900/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5">
            {others.map((o) => (
              <Link key={o.slug} href={`/solutions/${o.slug}`} className="pop group rounded-xl py-5 sm:px-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-paper text-navy-800 transition-all duration-300 group-hover:-rotate-6 group-hover:bg-brand-500 group-hover:text-navy-950">
                  <Icon name={o.icon} className="h-5 w-5" />
                </span>
                <p className="mt-3 font-semibold text-navy-900 underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-brand-500">
                  {o.name}
                </p>
                <p className="mt-1 text-sm leading-snug text-slate-500">{o.short}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
