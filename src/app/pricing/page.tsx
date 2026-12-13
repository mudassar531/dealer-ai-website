import type { Metadata } from "next";
import { Check, Plus } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { addOns, packages } from "@/data/pricing";
import { primaryCta } from "@/config/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing & Packages",
  description: "Packages for independent dealers, franchise stores and dealer groups: AI chat, voice agents, CRM and lead generation.",
  alternates: { canonical: "/pricing" },
};

const pricingFaqs = [
  {
    q: "How is pricing calculated?",
    a: "A one-time setup fee covers configuration, integrations and training. The monthly subscription depends on the products you choose and the number of rooftops. You'll get a written quote after your free audit.",
  },
  {
    q: "Is ad spend included?",
    a: "No. If you add lead generation, ad spend is paid directly to Meta and Google so you always see exactly what was spent.",
  },
  {
    q: "Can we start small and add more later?",
    a: "Yes. Many stores start with AI chat and SMS or the voice agent, then add CRM, service and reputation features once they see results.",
  },
  {
    q: "Are there per-call or per-message fees?",
    a: "Usage such as phone minutes and text messages is included up to the volume agreed in your quote. We'll size it to your store's real call and lead volume so there are no surprises.",
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple packages. Pricing built around your store."
        subtitle="Every package includes done-for-you setup, integration with your existing tools and ongoing tuning. Tell us about your store and we'll send a written quote."
      />

      <section className="bg-slate-50 pb-20 sm:pb-28">
        <Container>
          <div className="relative -mt-0 grid grid-cols-1 gap-6 pt-16 lg:grid-cols-3">
            {packages.map((p) => (
              <div
                key={p.name}
                className={cn(
                  "relative flex flex-col rounded-3xl p-8",
                  p.highlight
                    ? "bg-navy-950 text-white shadow-2xl ring-2 ring-brand-500 lg:-mt-4 lg:mb-4"
                    : "bg-white shadow-sm ring-1 ring-slate-200",
                )}
              >
                {p.highlight && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-signal-400 px-3.5 py-1 text-xs font-bold text-navy-950">
                    Most popular
                  </span>
                )}
                <h2 className={cn("text-xl font-bold", p.highlight ? "text-white" : "text-slate-900")}>{p.name}</h2>
                <p className={cn("mt-2 text-[15px] leading-relaxed", p.highlight ? "text-slate-300" : "text-slate-600")}>
                  {p.forWho}
                </p>
                <p className="mt-6 font-display">
                  {p.price ? (
                    <>
                      <span className="text-4xl font-extrabold">{p.price}</span>
                      {p.priceNote && (
                        <span className={cn("ml-1 text-sm", p.highlight ? "text-slate-400" : "text-slate-500")}>
                          {p.priceNote}
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="text-3xl font-extrabold">Custom quote</span>
                  )}
                </p>
                <ButtonLink
                  href={primaryCta.href}
                  variant={p.highlight ? "signal" : "primary"}
                  size="lg"
                  className="mt-6 w-full"
                >
                  {p.cta}
                </ButtonLink>
                <ul className="mt-8 space-y-3.5">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[15px]">
                      <span
                        className={cn(
                          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
                          p.highlight ? "bg-brand-500 text-white" : "bg-emerald-100 text-emerald-600",
                        )}
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      <span className={p.highlight ? "text-slate-200" : "text-slate-700"}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-3xl bg-white p-8 ring-1 ring-slate-200 sm:p-10">
            <h2 className="text-2xl font-bold text-slate-900">Add-ons</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {addOns.map((a) => (
                <div key={a.name} className="flex gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100">
                    <Plus className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">{a.name}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{a.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Faq items={pricingFaqs} title="Pricing questions" className="bg-white" />
      <CtaBand />
    </>
  );
}
