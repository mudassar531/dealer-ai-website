import { PlayCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Eyebrow } from "@/components/ui/Section";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { OvernightCallsMock } from "@/components/mockups/ProductMockups";

const points: { icon: IconName; title: string; body: string }[] = [
  { icon: "zap", title: "Answers instantly, 24/7", body: "Overflow, lunch hour, Saturdays and after hours." },
  { icon: "car", title: "Knows every car on your lot", body: "Live inventory, trims, colors and advertised prices." },
  { icon: "calendar", title: "Books into your calendar", body: "Test drives, appraisals and service visits." },
  { icon: "transfer", title: "Transfers with a summary", body: "Your team gets the context, the customer never repeats." },
];

export function VoiceSpotlight() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-28">
      <div className="absolute inset-0 bg-grid mask-fade-y opacity-60" aria-hidden="true" />
      <div
        className="absolute top-1/2 left-[-10%] h-[600px] w-[700px] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(58_102_255/0.25),transparent)]"
        aria-hidden="true"
      />
      <Container className="relative grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
        <div>
          <Eyebrow tone="dark">AI voice agent</Eyebrow>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl lg:leading-[1.08]">
            The receptionist that never puts a buyer on hold.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-300">
            A natural-sounding voice agent trained on your store. It picks up every call, answers real questions about
            real cars, books the appointment and logs everything to your CRM. When a human is needed, it transfers the
            call with a summary.
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {points.map((p) => (
              <div key={p.title} className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-brand-300 ring-1 ring-white/10">
                  <Icon name={p.icon} className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold">{p.title}</p>
                  <p className="mt-0.5 text-sm text-slate-400">{p.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/demo#voice" variant="signal" size="lg">
              <PlayCircle className="h-5 w-5" /> Watch a sample call
            </ButtonLink>
            <ButtonLink href="/solutions/ai-voice-agent" variant="outlineLight" size="lg">
              How it works
            </ButtonLink>
          </div>
        </div>
        <Reveal>
          <div className="animate-float">
            <OvernightCallsMock />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
