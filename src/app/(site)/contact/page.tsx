import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CalendarClock, Mail, MapPin } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Section";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { LeadForm } from "@/components/forms/LeadForm";
import { site, whatsappUrl } from "@/config/site";

export const metadata: Metadata = {
  title: "Start Your 14-Day Free Trial",
  description: "Start a free 14-day RooftopIQ trial with two dedicated engineers for your dealership.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const channels = [
    whatsappUrl && {
      icon: <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />,
      label: "WhatsApp",
      value: site.whatsappDisplay,
      href: whatsappUrl,
      external: true,
    },
    site.contactEmail && {
      icon: <Mail className="h-5 w-5 text-brand-600" />,
      label: "Email",
      value: site.contactEmail,
      href: `mailto:${site.contactEmail}`,
      external: false,
    },
    site.bookingUrl && {
      icon: <CalendarClock className="h-5 w-5 text-brand-600" />,
      label: "Book directly",
      value: "Pick a time on our calendar",
      href: site.bookingUrl,
      external: true,
    },
  ].filter(Boolean) as { icon: ReactNode; label: string; value: string; href: string; external: boolean }[];

  return (
    <>
      <PageHero
        title="Start your 14-day free trial"
        subtitle="Tell us about your store. An engineer will call you within one business day to book your kickoff, and two engineers set everything up with you."
      />
      <section className="bg-paper py-16 sm:py-24">
        <Container className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <LeadForm />
          </div>
          <aside className="space-y-4 lg:col-span-5">
            <div className="rounded-3xl bg-white p-7 ring-1 ring-navy-900/10">
              <h2 className="text-lg font-bold">Prefer to reach out directly?</h2>
              <ul className="mt-5 space-y-3">
                {channels.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="flex items-center gap-4 rounded-2xl bg-paper p-4 ring-1 ring-navy-900/10 transition-colors hover:bg-white hover:ring-brand-300"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white ring-1 ring-navy-900/10">
                        {c.icon}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold tracking-wide text-slate-500 uppercase">{c.label}</span>
                        <span className="block font-semibold break-all text-slate-900">{c.value}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              {site.location && (
                <p className="mt-5 flex items-center gap-2 text-sm text-slate-500">
                  <MapPin className="h-4 w-4" /> {site.location}
                </p>
              )}
            </div>
            <div className="rounded-3xl bg-navy-900 p-7 text-white">
              <h2 className="text-lg font-bold text-white">What happens next</h2>
              <ol className="mt-4 space-y-4 text-[15px] text-slate-300">
                {[
                  "An engineer calls you within one business day to book the kickoff.",
                  "We mystery-shop your phones, website and chat before that call.",
                  "Your two engineers connect your phones, CRM and inventory and train the AI.",
                  "After 14 days you see your own results and decide what's next.",
                ].map((step, i) => (
                  <li key={step} className="flex gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-500 text-xs font-bold text-navy-950">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
