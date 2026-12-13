import type { Metadata } from "next";
import { Building2, Car, Store, Wrench } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Icon, type IconName } from "@/components/ui/Icon";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBand } from "@/components/sections/CtaBand";
import { Credentials } from "@/components/ads/Credentials";
import { site } from "@/config/site";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description: `${site.name} builds AI voice agents, chatbots, CRMs and lead automation for car dealerships.`,
  alternates: { canonical: "/about" },
};

const principles: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "target",
    title: "Measure what sells cars",
    body: "Conversations are not a result. We report appointments set, appointments shown and vehicles sold, by source.",
  },
  {
    icon: "hand",
    title: "Humans stay in charge",
    body: "AI handles speed and volume. Your people handle negotiation, finance and relationships, and can take over any time.",
  },
  {
    icon: "plug",
    title: "Fit the store you already run",
    body: "We integrate with your CRM, phones, website and calendars instead of asking your team to learn another system.",
  },
  {
    icon: "shield",
    title: "Respect the customer",
    body: "Consent, opt-outs, honest AI disclosure and accurate information are non-negotiable in everything we build.",
  },
];

const whoWeServe = [
  { icon: Store, title: "Independent dealers", body: "Custom CRM, AI lead response and follow-up that gives a small team big-store speed." },
  { icon: Car, title: "Franchise stores", body: "Voice and chat AI integrated with your existing CRM, DMS and OEM-approved website." },
  { icon: Building2, title: "Dealer groups", body: "Multi-rooftop routing, shared reporting and custom integrations across stores." },
  { icon: Wrench, title: "Service departments", body: "Scheduling, reminders and follow-up that keep the service drive full." },
];

export default async function AboutPage() {
  const content = await getContent();
  return (
    <>
      <PageHero
        title="We help dealerships answer every customer, every time"
        subtitle="RooftopIQ brings 5 years in the automotive industry and 10 years of software development for clients worldwide to one job: turning shopper interest into showroom visits, with AI agents, CRMs, integrations and Meta and Google ads."
      />

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              align="left"
              title="Built around how a store actually runs"
            />
            <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-slate-600">
              <p>
                Dealerships spend heavily to get a shopper to call, click or chat, and then the moment of interest
                lands at 8 PM on a Sunday, or while every salesperson is with a customer.
              </p>
              <p>
                We started {site.name} to close that gap. We&apos;ve built custom CRMs, AI voice agents and chatbots for
                dealerships and integrated them with the systems those stores already depend on. Every project taught
                us the same thing: the technology only matters if it books real appointments and your team trusts it.
              </p>
              <p>
                So we don&apos;t just hand you software. Every store starts with a free {content.trial.days}-day trial and {content.trial.engineers} engineers
                who connect it, train it on your inventory and policies, and keep improving it with you.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="pop rounded-2xl bg-paper p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-brand-400">
                  <Icon name={p.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-bold text-navy-900">{p.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy-900 py-20 text-white sm:py-24">
        <Container>
          <SectionHeading
            tone="dark"
            title="The experience behind RooftopIQ"
            subtitle="We know how a store runs and how good software gets built. We've also planned and sold large Meta and Google ad campaigns, so we run your ads with the same care as your phones."
          />
          <Credentials items={content.credentials} tone="dark" className="mt-10" />
        </Container>
      </section>

      <section className="bg-paper py-20 sm:py-28">
        <Container>
          <SectionHeading title="Built for every kind of dealership" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whoWeServe.map((w) => (
              <div key={w.title} className="pop -mx-4 rounded-xl border-t-2 border-navy-900 px-4 pt-6 pb-4 hover:bg-white">
                <w.icon className="h-8 w-8 text-navy-700" strokeWidth={1.5} />
                <h3 className="mt-4 text-lg font-bold text-navy-900">{w.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{w.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <HowItWorks />
      <Testimonials className="bg-paper" />
      <CtaBand />
    </>
  );
}
