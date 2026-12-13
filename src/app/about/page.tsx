import type { Metadata } from "next";
import { Building2, Car, Store, Wrench } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Icon, type IconName } from "@/components/ui/Icon";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBand } from "@/components/sections/CtaBand";
import { site } from "@/config/site";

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

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={`About ${site.name}`}
        title="We help dealerships answer every customer, every time."
        subtitle="We're a team of automation engineers and AI builders focused on one industry: automotive retail. We design, build and manage the AI agents, CRMs and integrations that turn shopper interest into showroom visits."
      />

      <section className="bg-white py-20 sm:py-28">
        <Container className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Our story"
              title="Built from inside the dealership workflow"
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
                So we don&apos;t just hand you software. We set it up, connect it, train it on your store, and keep
                improving it every month.
              </p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map((p) => (
              <div key={p.title} className="rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200/80">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white">
                  <Icon name={p.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-bold text-slate-900">{p.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{p.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-slate-50 py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Who we work with" title="Built for every kind of dealership" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whoWeServe.map((w) => (
              <div key={w.title} className="rounded-2xl bg-white p-7 shadow-sm ring-1 ring-slate-200/80">
                <w.icon className="h-8 w-8 text-brand-600" strokeWidth={1.5} />
                <h3 className="mt-4 text-lg font-bold text-slate-900">{w.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{w.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <HowItWorks />
      <Testimonials className="bg-slate-50" />
      <CtaBand />
    </>
  );
}
