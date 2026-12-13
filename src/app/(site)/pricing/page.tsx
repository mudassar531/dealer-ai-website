import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Container, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { TrialSticker } from "@/components/sections/TrialSticker";
import { Tilt } from "@/components/ui/Tilt";
import { engineers } from "@/data/trial";
import { addOns } from "@/data/pricing";
import { getContent } from "@/lib/content";
import { ctaLabels } from "@/lib/content-schema";

export async function generateMetadata(): Promise<Metadata> {
  const { trial, pricing } = await getContent();
  return {
    title: `${trial.days}-Day Free Trial & Pricing`,
    description: `Try RooftopIQ free for ${trial.days} days with ${trial.engineers} dedicated engineers.${pricing.showPrices ? "" : " Plan pricing is coming soon."}`,
    alternates: { canonical: "/pricing" },
  };
}

const trialFaqs = [
  {
    q: "Do I need to pay anything to start?",
    a: "No. The {days}-day trial is free. You only need a short kickoff call and access to the systems we'll connect.",
  },
  {
    q: "What do the {engineers} engineers actually do?",
    a: "One connects your phones, CRM, inventory feed and calendars and manages your data. The other trains the AI on your store, sets the hand-off rules with you and reviews conversations every day. You can message them directly throughout the trial.",
  },
  {
    q: "What do you need from us?",
    a: "A one-hour kickoff call, someone who can grant access to your phone system and CRM, and your approval on scripts and hand-off rules before go-live.",
  },
  {
    q: "When will pricing be published?",
    a: "Soon. Plans will be priced by product and number of rooftops. Trial stores will see the options before their trial ends, and nothing continues unless you choose it.",
  },
];

export default async function PricingPage() {
  const content = await getContent();
  const { trial, pricing, plans } = content;
  const primaryCta = ctaLabels(content);
  return (
    <>
      <PageHero
        title={`${trial.days} days free, with ${trial.engineers} engineers on your side`}
        subtitle={`Run RooftopIQ on your own phones and leads. ${trial.engineers} engineers set it up with you one-on-one, so you judge it on real results.${pricing.showPrices ? "" : " Plan pricing is coming soon."}`}
      >
        <div className="mt-9">
          <ButtonLink href={primaryCta.href} size="lg">
            {primaryCta.label}
          </ButtonLink>
        </div>
      </PageHero>

      <section className="bg-paper py-20 sm:py-28">
        <Container className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              title="What you get during the trial"
              subtitle="Everything in the window sticker is switched on for your store, not a demo account."
            />
            <div className="mt-10 space-y-6">
              {engineers.map((en) => (
                <div key={en.title} className="pop -m-3 flex gap-4 rounded-2xl p-3 hover:bg-white">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-brand-400">
                    <en.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-lg font-semibold text-navy-900">{en.title}</p>
                    <p className="mt-1 text-[16px] leading-relaxed text-slate-600">{en.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">
            <Tilt max={4} className="mx-auto max-w-xl">
              <TrialSticker />
            </Tilt>
          </div>
        </Container>
      </section>

      <HowItWorks title={`How the ${trial.days} days run`} />

      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <SectionHeading
            title="Plans after the trial"
            subtitle={
              pricing.showPrices
                ? "Pick the plan that fits your store. Every plan starts with the free trial."
                : "Pricing is coming soon. Here's how the plans will be organized, so you know where your store fits."
            }
          />
          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[24px] bg-navy-900/10 ring-1 ring-navy-900/10 lg:grid-cols-3">
            {plans.map((p) => (
              <div key={p.name} className={p.highlight ? "pop relative bg-navy-900 p-8 text-white hover:z-10" : "pop relative bg-white p-8 hover:z-10"}>
                <h3 className={p.highlight ? "text-2xl font-bold text-white" : "text-2xl font-bold"}>{p.name}</h3>
                <p className={p.highlight ? "mt-2 text-slate-300" : "mt-2 text-slate-600"}>{p.forWho}</p>
                {pricing.showPrices && p.price ? (
                  <p className="mt-6 font-display">
                    <span className={p.highlight ? "text-4xl font-bold text-white" : "text-4xl font-bold text-navy-900"}>{p.price}</span>
                    {p.priceNote && (
                      <span className={p.highlight ? "ml-1 text-sm text-slate-300" : "ml-1 text-sm text-slate-500"}>{p.priceNote}</span>
                    )}
                  </p>
                ) : (
                  <p className={p.highlight ? "mt-6 font-display text-xl font-semibold text-brand-400" : "mt-6 font-display text-xl font-semibold text-slate-400"}>
                    Price coming soon
                  </p>
                )}
                <ul className="mt-6 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-[15px]">
                      <Check className={p.highlight ? "mt-0.5 h-4 w-4 shrink-0 text-brand-400" : "mt-0.5 h-4 w-4 shrink-0 text-brand-600"} strokeWidth={3} />
                      <span className={p.highlight ? "text-slate-200" : "text-slate-700"}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {addOns.map((a) => (
              <div key={a.name} className="pop -mx-4 rounded-xl border-t-2 border-navy-900/10 px-4 pt-5 pb-4 hover:bg-white">
                <p className="text-lg font-semibold text-navy-900">{a.name}</p>
                <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{a.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Faq items={trialFaqs} title="Trial questions" className="bg-white" />
      <CtaBand />
    </>
  );
}
