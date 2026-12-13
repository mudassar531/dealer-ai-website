"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

type Row = {
  icon: IconName;
  title: string;
  detail: string;
  before: { label: string; startSec?: number };
  after: string;
};

const rows: Row[] = [
  {
    icon: "moon",
    title: "Calls after closing",
    detail: "Shoppers call when they're off work. Most won't leave a voicemail.",
    before: { label: "Rang out to voicemail", startSec: 47 * 60 + 12 },
    after: "Answered on the first ring, test drive booked for Saturday",
  },
  {
    icon: "hourglass",
    title: "Internet leads",
    detail: "The first dealer to answer usually gets the visit.",
    before: { label: "Still waiting for a reply", startSec: 3 * 3600 + 12 * 60 + 5 },
    after: "Replied in 9 seconds with the car's stock number and a booking link",
  },
  {
    icon: "repeat",
    title: "Follow-up",
    detail: "Most buyers need several touches. Busy teams stop after two.",
    before: { label: "Day 3, two unanswered texts, follow-up stopped" },
    after: "Text 7 of 12 sent on day 19, customer replied and booked",
  },
  {
    icon: "phoneOff",
    title: "Service phones",
    detail: "Advisors are with customers, so the phone rings and rings.",
    before: { label: "On hold, caller about to hang up", startSec: 4 * 60 + 30 },
    after: "Service visit booked for Tuesday 8:00 AM, reminder scheduled",
  },
];

function fmt(sec: number) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const mm = String(m).padStart(h ? 2 : 1, "0");
  const ss = String(s).padStart(2, "0");
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

export function LeakPoints() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [fixed, setFixed] = useState(false);
  const [touched, setTouched] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  // Timers tick while the problem is showing.
  useEffect(() => {
    if (!inView || fixed) return;
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [inView, fixed]);

  // Show the fix once on its own, a few seconds after the section is read.
  useEffect(() => {
    if (!inView || touched) return;
    const t = setTimeout(() => {
      setFixed(true);
      setTouched(true);
    }, 4200);
    return () => clearTimeout(t);
  }, [inView, touched]);

  const choose = (v: boolean) => {
    setTouched(true);
    setFixed(v);
  };

  return (
    <section className="bg-paper py-20 sm:py-28">
      <Container>
        <SectionHeading
          title="Where deals slip away every week"
          subtitle="Ads, listings and your website bring shoppers in. Then they reach a voicemail, a slow reply or a follow-up that never comes."
        />

        <div ref={ref} className="mt-12 overflow-hidden rounded-[24px] bg-white ring-1 ring-navy-900/10">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-navy-900/10 px-5 py-4 sm:px-7">
            <p className="text-[15px] font-medium text-slate-600">
              {fixed ? "The same four moments, handled by RooftopIQ" : "A typical week at a busy store"}
            </p>
            <div role="radiogroup" aria-label="Compare" className="relative flex rounded-full bg-paper p-1 ring-1 ring-navy-900/10">
              {[
                { v: false, label: "Today" },
                { v: true, label: "With RooftopIQ" },
              ].map((o) => (
                <button
                  key={o.label}
                  type="button"
                  role="radio"
                  aria-checked={fixed === o.v}
                  onClick={() => choose(o.v)}
                  className={cn(
                    "relative z-10 rounded-full px-4 py-1.5 text-sm font-semibold transition-colors",
                    fixed === o.v ? (o.v ? "text-navy-950" : "text-white") : "text-slate-500 hover:text-navy-900",
                  )}
                >
                  {fixed === o.v && (
                    <motion.span
                      layoutId="leak-toggle"
                      className={cn("absolute inset-0 -z-10 rounded-full", o.v ? "bg-brand-500" : "bg-navy-900")}
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                    />
                  )}
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <ul className="divide-y divide-navy-900/10">
            {rows.map((r, i) => (
              <li key={r.title} className="pop-row grid gap-4 px-5 py-5 sm:px-7 md:grid-cols-12 md:items-center">
                <div className="flex items-start gap-4 md:col-span-5">
                  <span
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors duration-500",
                      fixed ? "bg-brand-500 text-navy-950" : "bg-navy-900 text-white",
                    )}
                  >
                    <Icon name={r.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold">{r.title}</h3>
                    <p className="mt-0.5 text-[15px] leading-snug text-slate-500">{r.detail}</p>
                  </div>
                </div>

                <div className="relative min-h-[56px] md:col-span-7">
                  <AnimatePresence mode="wait" initial={false}>
                    {fixed ? (
                      <motion.div
                        key="after"
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -24 }}
                        transition={{ duration: 0.35, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
                        className="flex items-center gap-3 rounded-2xl bg-brand-50 px-4 py-3 text-[15px] font-medium text-brand-900 ring-1 ring-brand-200"
                      >
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-brand-600" />
                        {r.after}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="before"
                        initial={{ opacity: 0, x: -24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 24 }}
                        transition={{ duration: 0.35, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
                        className="flex items-center justify-between gap-3 rounded-2xl bg-rose-50 px-4 py-3 text-[15px] text-rose-900 ring-1 ring-rose-200"
                      >
                        <span className="flex items-center gap-3">
                          <span className="relative flex h-2.5 w-2.5 shrink-0">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-60" />
                            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500" />
                          </span>
                          {r.before.label}
                        </span>
                        {r.before.startSec !== undefined && (
                          <span className="font-display text-lg font-semibold tabular-nums">
                            {fmt(r.before.startSec + elapsed)}
                          </span>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
