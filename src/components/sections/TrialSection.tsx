import { Container } from "@/components/ui/Section";
import { TrialSticker } from "./TrialSticker";
import { Tilt } from "@/components/ui/Tilt";
import { CountUp } from "@/components/ui/CountUp";
import { getContent } from "@/lib/content";

export async function TrialSection() {
  const { trial } = await getContent();
  return (
    <section id="trial" className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28">
      <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="text-[2rem] leading-[1.08] font-bold text-white sm:text-[2.6rem] lg:text-[3.1rem]">
            Try it on your own phones for {trial.days} days
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-300">
            No slide decks and no sandbox. {trial.engineers} engineers connect RooftopIQ to your store, train it on your inventory and
            policies, and stay with you one-on-one until the trial ends. Then you decide.
          </p>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {[
              [String(trial.days), "days free"],
              [String(trial.engineers), "dedicated engineers"],
              ["$0", "during the trial"],
            ].map(([v, k]) => (
              <div key={k}>
                <dt className="sr-only">{k}</dt>
                <dd className="font-display text-4xl font-bold text-brand-400">
                  <CountUp text={v} />
                </dd>
                <dd className="mt-1 text-sm text-slate-400">{k}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="lg:col-span-6">
          <Tilt max={4} className="mx-auto max-w-lg">
            <TrialSticker />
          </Tilt>
        </div>
      </Container>
    </section>
  );
}
