import { Mail } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { LeadForm } from "@/components/forms/LeadForm";
import { getContent } from "@/lib/content";
import { whatsappLink } from "@/lib/content-schema";


export async function CtaBand({ id = "get-started" }: { id?: string }) {
  const content = await getContent();
  const { days, engineers } = content.trial;
  const c = content.contact;
  const whatsappUrl = whatsappLink(content);
  const next = [
    "An engineer calls you within one business day to book the kickoff",
    "We mystery-shop your store before the call and show you what we found",
    `${engineers} engineers set everything up with you over the first ${days} days`,
    "You see your own appointments and results before deciding anything",
  ];
  return (
    <section id={id} className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-28">
      <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
        <div className="lg:sticky lg:top-28">
          <h2 className="text-[2rem] leading-[1.08] font-bold text-white sm:text-[2.6rem] lg:text-[3.1rem]">
            Start your {days}-day free trial
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-300">
            Tell us about your store. Here&apos;s what happens next:
          </p>
          <ol className="mt-7 space-y-4">
            {next.map((step, i) => (
              <li key={step} className="flex items-start gap-4 text-slate-200">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-500 font-display text-sm font-bold text-navy-950">
                  {i + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col gap-3 text-sm text-slate-300 sm:flex-row sm:flex-wrap sm:gap-6">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium hover:text-white"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> WhatsApp {c.whatsappDisplay}
              </a>
            )}
            {c.email && (
              <a href={`mailto:${c.email}`} className="inline-flex items-center gap-2 font-medium break-all hover:text-white">
                <Mail className="h-5 w-5 shrink-0 text-brand-400" /> {c.email}
              </a>
            )}
          </div>
        </div>
        <LeadForm />
      </Container>
    </section>
  );
}
