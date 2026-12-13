import { CheckCircle2, PlayCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { HeroDashboard } from "@/components/mockups/HeroDashboard";
import { primaryCta } from "@/config/site";

const proof = ["Done-for-you setup", "Works with your current CRM", "Your team can take over any conversation"];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-0 bg-grid mask-fade-y" aria-hidden="true" />
      <div
        className="absolute top-[-20%] left-1/2 h-[720px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(58_102_255/0.35),transparent)]"
        aria-hidden="true"
      />
      <div
        className="absolute top-[30%] right-[-10%] h-[420px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgb(251_191_36/0.12),transparent)]"
        aria-hidden="true"
      />

      <Container className="relative pt-16 pb-10 text-center sm:pt-24">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 text-[13px] font-medium text-brand-100 ring-1 ring-white/10">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          AI agents + CRM automation built for car dealerships
        </span>

        <h1 className="mx-auto mt-6 max-w-5xl text-4xl leading-[1.05] font-extrabold sm:text-6xl lg:text-7xl">
          Turn every call, click and chat into a <span className="text-gradient">booked appointment.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">
          AI voice agents that answer every sales and service call, chatbots that reply to leads in seconds, and a
          CRM that follows up for you, all connected to your inventory and the tools your store already uses.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href={primaryCta.href} size="lg" variant="signal" className="w-full sm:w-auto">
            {primaryCta.label}
          </ButtonLink>
          <ButtonLink href="/demo#voice" size="lg" variant="outlineLight" className="w-full sm:w-auto">
            <PlayCircle className="h-5 w-5" /> Hear the AI take a call
          </ButtonLink>
        </div>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-300">
          {proof.map((p) => (
            <li key={p} className="flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-400" /> {p}
            </li>
          ))}
        </ul>
      </Container>

      <Container className="relative pb-0">
        <div className="relative mx-auto max-w-6xl translate-y-0 pb-16 sm:pb-24">
          <div
            className="absolute -inset-x-6 top-10 bottom-10 rounded-[40px] bg-brand-500/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative">
            <HeroDashboard />
          </div>
        </div>
      </Container>
    </section>
  );
}
