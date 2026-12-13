"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Bot, CheckCircle2, Pause, PhoneCall, Play, RotateCcw, UserRound } from "lucide-react";
import { Waveform } from "@/components/mockups/primitives";
import { cn } from "@/lib/utils";

type Line = { who: "ai" | "caller"; text: string; capture?: Partial<Record<FieldKey, string>> };
type FieldKey = "name" | "phone" | "intent" | "vehicle" | "trade" | "appointment" | "crm";

const fieldLabels: Record<FieldKey, string> = {
  name: "Customer",
  phone: "Phone",
  intent: "Intent",
  vehicle: "Vehicle",
  trade: "Trade-in",
  appointment: "Appointment",
  crm: "CRM",
};

const scenarios: { id: string; label: string; meta: string; lines: Line[] }[] = [
  {
    id: "sales",
    label: "Sales call, after hours",
    meta: "Sunday 8:52 PM, sales line",
    lines: [
      {
        who: "ai",
        text: "Thanks for calling Sample Motors, this is Ava, the dealership's virtual assistant. This call may be recorded. How can I help?",
      },
      {
        who: "caller",
        text: "Hi, I saw a gray 2023 F-150 XLT on your website. Is it still there?",
        capture: { phone: "(214) 555-0148", intent: "Buying a used truck" },
      },
      {
        who: "ai",
        text: "It is! The 2023 F-150 XLT, stock F7712, with 21,300 miles. It has the 3.5 EcoBoost and the tow package. Would you like to come see it?",
        capture: { vehicle: "2023 F-150 XLT, #F7712" },
      },
      {
        who: "caller",
        text: "Maybe tomorrow after work. I'd also want to trade in my 2018 Silverado.",
        capture: { trade: "2018 Silverado" },
      },
      {
        who: "ai",
        text: "Great, we'll appraise the Silverado while you test drive. I have 5:30 or 6:15 PM tomorrow. Which works better?",
      },
      { who: "caller", text: "5:30. My name's Chris Morgan." , capture: { name: "Chris Morgan" } },
      {
        who: "ai",
        text: "You're booked for tomorrow at 5:30 PM with Andre, Chris. I've texted you the confirmation and directions. Anything else?",
        capture: { appointment: "Mon 5:30 PM, test drive + appraisal", crm: "Lead created, summary attached" },
      },
    ],
  },
  {
    id: "service",
    label: "Service call, overflow",
    meta: "Tuesday 7:41 AM, service line",
    lines: [
      {
        who: "ai",
        text: "Thanks for calling Sample Motors service, this is Ava, the virtual assistant. This call may be recorded. How can I help?",
      },
      {
        who: "caller",
        text: "My check engine light came on this morning. Can I bring my Camry in?",
        capture: { phone: "(469) 555-0193", intent: "Service, check engine light" },
      },
      {
        who: "ai",
        text: "Of course. I can see a 2021 Camry SE on your profile. Is that the vehicle?",
        capture: { vehicle: "2021 Camry SE", name: "Dana Lee" },
      },
      { who: "caller", text: "Yes, that's the one. Is it safe to drive?" },
      {
        who: "ai",
        text: "If the light is flashing, or the car drives differently, please don't drive it, and I can arrange a tow. If it's steady, our technicians can diagnose it today. Is it steady?",
      },
      { who: "caller", text: "It's steady. Can I wait for it?" },
      {
        who: "ai",
        text: "Yes. I've booked a diagnostic today at 10:30 AM as a waiter. Your advisor is Lisa, and I've texted you the confirmation.",
        capture: { appointment: "Today 10:30 AM, diagnostic (waiter)", crm: "RO note added, advisor notified" },
      },
    ],
  },
];

const LINE_MS = 2600;

export function VoiceDemo({ className }: { className?: string }) {
  const [scenarioId, setScenarioId] = useState(scenarios[0].id);
  const [shown, setShown] = useState(0);
  const [playing, setPlaying] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);
  const scenario = scenarios.find((s) => s.id === scenarioId)!;
  const done = shown >= scenario.lines.length;

  const active = playing && !done;

  useEffect(() => {
    if (!active) return;
    const id = setTimeout(() => setShown((s) => s + 1), shown === 0 ? 300 : LINE_MS);
    return () => clearTimeout(id);
  }, [active, shown]);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [shown]);

  const captured: Partial<Record<FieldKey, string>> = {};
  scenario.lines.slice(0, shown).forEach((l) => Object.assign(captured, l.capture));

  const pick = (id: string) => {
    setScenarioId(id);
    setShown(0);
    setPlaying(false);
  };

  const toggle = () => {
    if (done) {
      setShown(0);
      setPlaying(true);
      return;
    }
    setPlaying((p) => !p);
  };

  const speaker = shown > 0 && !done ? scenario.lines[shown - 1]?.who : null;

  return (
    <div className={cn("overflow-hidden rounded-3xl bg-navy-950 text-white shadow-[0_40px_90px_-30px_rgb(0_0_0/0.6)] ring-1 ring-white/10", className)}>
      <div className="flex flex-wrap gap-2 border-b border-white/10 p-3">
        {scenarios.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => pick(s.id)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
              s.id === scenarioId ? "bg-white text-navy-950" : "text-slate-300 hover:bg-white/10",
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5">
        <div className="border-white/10 p-5 lg:col-span-3 lg:border-r">
          <div className="flex items-center gap-3">
            <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-brand-500/15 text-brand-400">
              <PhoneCall className="h-5 w-5" />
              {active && <span className="absolute inset-0 animate-ping-slow rounded-full bg-brand-400/25" />}
            </span>
            <div className="flex-1">
              <p className="font-semibold">Incoming call</p>
              <p className="text-xs text-slate-400">{scenario.meta}</p>
            </div>
            <button
              type="button"
              onClick={toggle}
              className="flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-bold text-navy-950 transition-colors hover:bg-brand-400"
            >
              {done ? (
                <>
                  <RotateCcw className="h-4 w-4" /> Replay
                </>
              ) : active ? (
                <>
                  <Pause className="h-4 w-4" /> Pause
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" /> {shown === 0 ? "Play call" : "Resume"}
                </>
              )}
            </button>
          </div>

          <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
            <span className="w-20 text-xs font-semibold text-slate-400">
              {speaker === "ai" ? "Ava (AI)" : speaker === "caller" ? "Caller" : active ? "Connecting" : "Ready"}
            </span>
            <Waveform
              bars={36}
              active={active && !!speaker}
              className="h-7 flex-1"
              barClassName={speaker === "caller" ? "bg-slate-300" : "bg-brand-400"}
            />
          </div>

          <div ref={scroller} className="mt-4 h-[300px] space-y-3 overflow-y-auto pr-1" aria-live="polite">
            {shown === 0 && (
              <div className="flex h-full flex-col items-center justify-center text-center text-slate-400">
                <Play className="mb-3 h-8 w-8 text-slate-500" />
                <p className="text-sm">Press “Play call” to watch the AI handle a real-world call,</p>
                <p className="text-sm">and see the CRM record fill itself in on the right.</p>
              </div>
            )}
            <AnimatePresence initial={false}>
              {scenario.lines.slice(0, shown).map((l, i) => (
                <motion.div
                  key={`${scenario.id}-${i}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={cn("flex gap-2.5", l.who === "ai" ? "flex-row" : "flex-row-reverse")}
                >
                  <span
                    className={cn(
                      "flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
                      l.who === "ai" ? "bg-brand-500 text-navy-950" : "bg-white/15",
                    )}
                  >
                    {l.who === "ai" ? <Bot className="h-4 w-4" /> : <UserRound className="h-4 w-4" />}
                  </span>
                  <p
                    className={cn(
                      "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed",
                      l.who === "ai" ? "rounded-tl-sm bg-brand-500 text-navy-950" : "rounded-tr-sm bg-white/10 text-slate-100",
                    )}
                  >
                    {l.text}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className="bg-white/[0.03] p-5 lg:col-span-2">
          <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">CRM record, filled in live</p>
          <dl className="mt-4 space-y-2.5">
            {(Object.keys(fieldLabels) as FieldKey[]).map((k) => {
              const v = captured[k];
              return (
                <div
                  key={k}
                  className={cn(
                    "flex items-start justify-between gap-3 rounded-xl px-3.5 py-2.5 ring-1 transition-all duration-500",
                    v ? "bg-white/[0.07] ring-brand-400/40" : "bg-white/[0.03] ring-white/10",
                  )}
                >
                  <dt className="text-xs text-slate-400">{fieldLabels[k]}</dt>
                  <dd className={cn("text-right text-[13px] font-medium", v ? "text-white" : "text-slate-600")}>
                    {v ? (
                      <span className="inline-flex items-center gap-1.5">
                        {k === "crm" && <CheckCircle2 className="h-3.5 w-3.5 text-brand-400" />}
                        {v}
                      </span>
                    ) : (
                      "—"
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
          <p className="mt-4 text-xs leading-relaxed text-slate-500">
            Simulated call with a fictional dealership, shown as text. Your live agent is configured with your store&apos;s
            voice, inventory, hours and hand-off rules.
          </p>
        </div>
      </div>
    </div>
  );
}
