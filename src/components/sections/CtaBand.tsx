import { CheckCircle2, Mail } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { LeadForm } from "@/components/forms/LeadForm";
import { site, whatsappUrl } from "@/config/site";

const included = [
  "A mystery-shop of your phones, web forms and chat",
  "A report of where leads are slipping, with recordings",
  "A live demo of the AI trained on your inventory",
  "A clear plan and written quote, with no obligation",
];

export function CtaBand({ id = "get-started" }: { id?: string }) {
  return (
    <section id={id} className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-28">
      <div className="absolute inset-0 bg-grid mask-fade-y opacity-70" aria-hidden="true" />
      <div
        className="absolute right-[-10%] bottom-[-30%] h-[700px] w-[800px] rounded-full bg-[radial-gradient(closest-side,rgb(58_102_255/0.3),transparent)]"
        aria-hidden="true"
      />
      <Container className="relative grid grid-cols-1 items-start gap-12 lg:grid-cols-2">
        <div className="lg:sticky lg:top-28">
          <p className="text-sm font-semibold tracking-wider text-signal-300 uppercase">Free missed-lead audit</p>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl lg:leading-[1.08]">
            See exactly how many deals your store is missing.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            Book a 30-minute demo. Before the call, we&apos;ll secret-shop your store the way a real customer would and
            show you what we find.
          </p>
          <ul className="mt-8 space-y-3">
            {included.map((i) => (
              <li key={i} className="flex items-start gap-3 text-slate-200">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                {i}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3 text-sm text-slate-300 sm:flex-row sm:flex-wrap sm:gap-6">
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium hover:text-white"
              >
                <WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> WhatsApp {site.whatsappDisplay}
              </a>
            )}
            {site.contactEmail && (
              <a href={`mailto:${site.contactEmail}`} className="inline-flex items-center gap-2 font-medium hover:text-white">
                <Mail className="h-5 w-5 text-brand-300" /> {site.contactEmail}
              </a>
            )}
          </div>
        </div>
        <LeadForm />
      </Container>
    </section>
  );
}
