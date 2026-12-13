import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, PlayCircle, ShieldCheck, XCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Eyebrow, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Mockup } from "@/components/mockups/ProductMockups";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { Testimonials } from "@/components/sections/Testimonials";
import { primaryCta } from "@/config/site";
import { getSolution, solutions } from "@/data/solutions";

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

  const others = solutions.filter((x) => x.slug !== s.slug);
  const demoHref = s.mockup === "chat" ? "/demo#chat" : "/demo#voice";

  return (
    <>
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="absolute inset-0 bg-grid mask-fade-y" aria-hidden="true" />
        <div
          className="absolute top-[-20%] right-[-10%] h-[700px] w-[900px] rounded-full bg-[radial-gradient(closest-side,rgb(58_102_255/0.3),transparent)]"
          aria-hidden="true"
        />
        <Container className="relative grid grid-cols-1 items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
          <div>
            <Eyebrow tone="dark">
              <Icon name={s.icon} className="h-3.5 w-3.5" /> {s.name}
            </Eyebrow>
            <h1 className="mt-5 text-4xl leading-[1.08] font-extrabold sm:text-5xl">{s.headline}</h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">{s.subhead}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={primaryCta.href} variant="signal" size="lg">
                {primaryCta.label}
              </ButtonLink>
              <ButtonLink href={demoHref} variant="outlineLight" size="lg">
                <PlayCircle className="h-5 w-5" /> Try the demo
              </ButtonLink>
            </div>
          </div>
          <Reveal>
            <Mockup kind={s.mockup} />
          </Reveal>
        </Container>
      </section>

      {/* Pains → outcomes */}
      <section className="bg-white py-20 sm:py-24">
        <Container className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-rose-50/60 p-8 ring-1 ring-rose-100">
            <p className="text-sm font-semibold tracking-wider text-rose-600 uppercase">Without it</p>
            <ul className="mt-5 space-y-4">
              {s.pains.map((p) => (
                <li key={p} className="flex gap-3 text-[15px] text-slate-700">
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" /> {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-emerald-50/60 p-8 ring-1 ring-emerald-100">
            <p className="text-sm font-semibold tracking-wider text-emerald-700 uppercase">With {s.name}</p>
            <ul className="mt-5 space-y-4">
              {s.outcomes.map((o) => (
                <li key={o} className="flex gap-3 text-[15px] text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" /> {o}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Features */}
      <section className="bg-slate-50 py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Features" title={`What ${s.name} does for your store`} />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {s.features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.08} className="h-full">
                <div className="h-full rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-200/80 transition-shadow hover:shadow-lg">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                    <Icon name={f.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">{f.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{f.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          {s.note && (
            <p className="mx-auto mt-10 flex max-w-2xl items-center justify-center gap-2 text-center text-sm font-medium text-slate-600">
              <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-500" /> {s.note}
            </p>
          )}
        </Container>
      </section>

      {/* Steps */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Getting started" title="How we set it up" />
          <ol className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-3">
            {s.steps.map((st, i) => (
              <li key={st.title} className="relative rounded-2xl bg-slate-50 p-7 ring-1 ring-slate-200/80">
                <span className="font-display text-5xl font-extrabold text-brand-100">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-bold text-slate-900">{st.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{st.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <Testimonials className="bg-slate-50" />

      <Faq items={s.faqs} title={`${s.name}: common questions`} />

      {/* Related */}
      <section className="bg-white py-20">
        <Container>
          <h2 className="text-center text-2xl font-bold text-slate-900">Works even better together</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/solutions/${o.slug}`}
                className="group rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200/80 transition-all hover:-translate-y-0.5 hover:bg-white hover:shadow-lg"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-600 ring-1 ring-slate-200 group-hover:bg-brand-600 group-hover:text-white">
                  <Icon name={o.icon} className="h-5 w-5" />
                </span>
                <p className="mt-4 font-semibold text-slate-900">{o.name}</p>
                <p className="mt-1 text-sm leading-snug text-slate-500">{o.short}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                  Learn more <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
