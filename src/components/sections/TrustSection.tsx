"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useInView, useReducedMotion } from "motion/react";
import { Check, MessageSquareText } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const ease = [0.2, 0.7, 0.2, 1] as const;
const STEP_MS = 2400;

const guardrails: { icon: IconName; title: string; body: string }[] = [
  { icon: "check", title: "Consent capture", body: "Consent is recorded before automated texts and calls go out." },
  { icon: "phoneOff", title: "Opt-out handling", body: "STOP and do-not-contact requests are honored across every channel." },
  { icon: "moon", title: "Quiet hours", body: "No outbound texts or calls outside the hours you set." },
  {
    icon: "mic",
    title: "AI and recording disclosures",
    body: "Callers are told they're talking with an AI and that calls are recorded.",
  },
  {
    icon: "message",
    title: "Registered business texting",
    body: "Texts go out from registered business numbers, not personal phones.",
  },
  { icon: "lock", title: "Nothing goes live unapproved", body: "You sign off on every script, price rule and hand-off first." },
];

const handoff: { icon: IconName; title: string; body: string }[] = [
  { icon: "phone", title: "The AI answers", body: "First ring, from your inventory, hours and policies." },
  { icon: "target", title: "It qualifies", body: "The car, the timing, the trade-in and how they like to be reached." },
  { icon: "hand", title: "It spots a human moment", body: "Price, financing or an upset customer? It stops and hands off." },
  { icon: "send", title: "Your rep gets the brief", body: "A text with the customer, the car and a call summary." },
  { icon: "users", title: "One-tap takeover", body: "Your rep picks it up. Everything is already in the CRM." },
];

function HandoffFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const current = reduce ? handoff.length - 1 : step;

  useEffect(() => {
    if (!inView || reduce) return;
    // Hold on the last step a little longer before starting over.
    const wait = step === handoff.length - 1 ? STEP_MS * 2 : STEP_MS;
    const t = setTimeout(() => setStep((s) => (s + 1) % handoff.length), wait);
    return () => clearTimeout(t);
  }, [inView, step, reduce]);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-[24px] bg-navy-900 p-6 text-white shadow-[0_30px_70px_-28px_rgb(7_18_36/0.55)] sm:p-8"
    >
      <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative">
        <p className="text-[13px] font-semibold tracking-[0.18em] text-brand-400 uppercase">How a hand-off works</p>
        <ol className="relative mt-6">
          {/* progress rail */}
          <span className="absolute top-2 bottom-2 left-[19px] w-[2px] rounded-full bg-white/10" aria-hidden="true" />
          <motion.span
            className="absolute top-2 left-[19px] w-[2px] origin-top rounded-full bg-brand-400"
            style={{ height: "calc(100% - 16px)" }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: current / (handoff.length - 1) }}
            transition={{ duration: 0.6, ease }}
            aria-hidden="true"
          />
          {handoff.map((s, i) => {
            const state = i < current ? "done" : i === current ? "active" : "todo";
            return (
              <li
                key={s.title}
                className="relative flex gap-4 pb-5 last:pb-0"
                aria-current={state === "active" ? "step" : undefined}
              >
                <motion.span
                  className={cn(
                    "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ring-1 transition-colors duration-300",
                    state === "todo" && "bg-navy-900 text-slate-500 ring-white/15",
                    state === "active" && "bg-brand-500 text-navy-950 ring-brand-400",
                    state === "done" && "bg-brand-500/15 text-brand-300 ring-brand-400/40",
                  )}
                  animate={state === "active" ? { scale: [1, 1.12, 1] } : { scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  {state === "done" ? (
                    <Check className="h-4 w-4" strokeWidth={3} />
                  ) : (
                    <Icon name={s.icon} className="h-[18px] w-[18px]" />
                  )}
                </motion.span>
                <div className="pt-1.5">
                  <p
                    className={cn(
                      "font-display text-[16.5px] font-semibold transition-colors duration-300",
                      state === "todo" ? "text-slate-400" : "text-white",
                    )}
                  >
                    {s.title}
                  </p>
                  <p
                    className={cn(
                      "mt-0.5 text-[14.5px] leading-snug transition-colors duration-300",
                      state === "todo" ? "text-slate-500" : "text-slate-300",
                    )}
                  >
                    {s.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        {/* The text your rep receives (sample) */}
        <div className="mt-6 min-h-[92px]">
          <AnimatePresence>
            {current >= 3 && (
              <motion.div
                key="brief"
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.4, ease }}
                className="rounded-2xl rounded-bl-md bg-white p-4 text-navy-900"
              >
                <p className="flex items-center gap-1.5 text-[11.5px] font-semibold text-slate-500">
                  <MessageSquareText className="h-3.5 w-3.5" /> Text to your sales rep · sample
                </p>
                <p className="mt-1.5 text-[14px] leading-snug">
                  <b>Hot lead:</b> Maria G. wants an out-the-door price on the silver Camry SE (stock #T4821). Prefers text, has a
                  trade-in. Full summary is in the CRM.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/** Compliance guardrails beside an animated AI-to-human hand-off. */
export function TrustSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="trust" className="bg-paper py-20 sm:py-28">
        <Container>
          <SectionHeading
            title="Compliant by default. A human whenever it counts."
            subtitle="Automated calls and texts come with rules. RooftopIQ is set up with them from day one, and your team can step into any conversation."
          />
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
              {guardrails.map((g, i) => (
                <motion.li
                  key={g.title}
                  className="pop rounded-2xl bg-white p-5 ring-1 ring-navy-900/10"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: (i % 2) * 0.08 + Math.floor(i / 2) * 0.06, ease }}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700 ring-1 ring-brand-200">
                    <Icon name={g.icon} className="h-5 w-5" />
                  </span>
                  <p className="mt-4 font-display text-[17px] font-semibold text-navy-900">{g.title}</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-slate-600">{g.body}</p>
                </motion.li>
              ))}
              <li className="text-[13px] leading-relaxed text-slate-500 sm:col-span-2">
                We&apos;re glad to work alongside your compliance team or attorney on your store&apos;s specific requirements.
              </li>
            </ul>
            <div className="lg:col-span-5">
              <HandoffFlow />
            </div>
          </div>
        </Container>
      </section>
    </MotionConfig>
  );
}
