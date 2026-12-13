import { ArrowRight, Sparkles } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { leakPoints } from "@/data/home";

export function LeakPoints() {
  return (
    <section className="relative bg-slate-50 py-20 sm:py-28">
      <div className="absolute inset-0 bg-grid-light mask-fade-y" aria-hidden="true" />
      <Container className="relative">
        <SectionHeading
          eyebrow="The problem"
          title={
            <>
              Your store is already paying for leads <br className="hidden lg:block" />
              it never gets to talk to.
            </>
          }
          subtitle="Ads, listings and your website bring shoppers in. Then deals slip away in four predictable places."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {leakPoints.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="h-full">
              <article className="group flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 transition-shadow hover:shadow-lg">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-500 ring-1 ring-rose-100">
                    <Icon name={p.icon} className="h-5 w-5" />
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-500">
                    {p.time}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-900">{p.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{p.body}</p>
                <div className="mt-auto pt-5">
                  <div className="flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-[14px] leading-snug text-emerald-900 ring-1 ring-emerald-100">
                    <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    {p.fix}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-center">
          <a href="#roi" className="inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700">
            Estimate what these leaks cost your store <ArrowRight className="h-4 w-4" />
          </a>
        </p>
      </Container>
    </section>
  );
}
