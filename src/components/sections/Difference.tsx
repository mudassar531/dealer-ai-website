"use client";

import { MotionConfig, motion } from "motion/react";
import { Check, X } from "lucide-react";
import { LogoMark } from "@/components/layout/Logo";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { CountUp } from "@/components/ui/CountUp";
import { useContent } from "@/components/content/ContentProvider";
import { difference, stack } from "@/data/home";
import { cn } from "@/lib/utils";

const ease = [0.2, 0.7, 0.2, 1] as const;

/**
 * "Before / with RooftopIQ" comparison: one row per part of the store, the RooftopIQ column
 * raised as its own card. Rows reveal one after another as the table scrolls into view.
 */
export function Difference() {
  const { trial } = useContent();
  const jobs = stack.filter((r) => r.mode === "built-in").length;
  const stats = [
    { value: "24/7", label: "calls, texts and chats answered", count: false },
    { value: String(jobs), label: "front-desk jobs in one platform", count: true },
    { value: String(trial.engineers), label: "dedicated engineers on your store", count: true },
    { value: `${trial.days} days`, label: "free trial on your real leads", count: true },
  ];
  const last = difference.length - 1;

  return (
    <MotionConfig reducedMotion="user">
      <section id="difference" className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-28">
        <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute top-1/3 right-[-10%] h-[520px] w-[520px] rounded-full bg-brand-500/10 blur-[120px]"
          aria-hidden="true"
        />
        <Container className="relative">
          <p className="mb-4 text-[13px] font-semibold tracking-[0.18em] text-brand-400 uppercase">The RooftopIQ difference</p>
          <SectionHeading
            tone="dark"
            title="From missed calls to a front desk that never clocks out"
            subtitle="Slow replies, dropped follow-up and disconnected tools cost dealerships sales every week. Here is what changes when RooftopIQ picks up the work."
          />

          {/* Headline figures */}
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-[20px] bg-white/10 ring-1 ring-white/10 lg:grid-cols-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="bg-navy-950/90 px-6 py-6 sm:px-7"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease }}
              >
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-4xl font-bold text-white sm:text-5xl">
                  {s.count ? <CountUp text={s.value} /> : s.value}
                </dd>
                <dd className="mt-1.5 text-[14px] text-slate-400">{s.label}</dd>
              </motion.div>
            ))}
          </dl>

          {/* Comparison table */}
          <div className="mt-10 md:mt-14" role="table" aria-label="Your store before and with RooftopIQ">
            <div role="rowgroup" className="hidden md:grid md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.1fr)_minmax(0,1.25fr)]">
              <div role="row" className="contents">
                <span role="columnheader">
                  <span className="sr-only">Area</span>
                </span>
                <span role="columnheader" className="self-end px-7 pb-6 font-display text-2xl font-semibold text-slate-300">
                  Without RooftopIQ
                </span>
                <span
                  role="columnheader"
                  className="flex items-center gap-3 rounded-t-[22px] bg-white/[0.06] px-7 pt-7 pb-6 font-display text-2xl font-semibold text-white ring-1 ring-white/10 [clip-path:inset(-2px_-2px_0_-2px)]"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500 text-navy-950 shadow-[0_0_30px_-4px_rgb(16_185_129/0.8)]">
                    <LogoMark className="h-5 w-5" />
                  </span>
                  With RooftopIQ
                </span>
              </div>
            </div>

            <div role="rowgroup" className="space-y-3 md:space-y-0">
              {difference.map((row, i) => (
                <motion.div
                  role="row"
                  key={row.area}
                  className="group grid overflow-hidden rounded-2xl bg-white/[0.03] ring-1 ring-white/10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.1fr)_minmax(0,1.25fr)] md:overflow-visible md:rounded-none md:bg-transparent md:ring-0"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: 0.05 * i, ease }}
                >
                  <div
                    role="rowheader"
                    className="flex items-center gap-3 px-5 pt-5 text-[15px] font-medium text-slate-300 md:border-t md:border-white/10 md:px-2 md:py-6"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.06] text-brand-300 ring-1 ring-white/10 transition-transform duration-300 group-hover:-rotate-6">
                      <Icon name={row.icon} className="h-[18px] w-[18px]" />
                    </span>
                    {row.area}
                  </div>

                  <div
                    role="cell"
                    className="flex items-start gap-3 px-5 pt-4 text-[15.5px] leading-snug text-slate-400 md:items-center md:border-t md:border-white/10 md:px-7 md:py-6"
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-500/15 text-rose-400 md:mt-0">
                      <X className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span>
                      <span className="sr-only">Without RooftopIQ: </span>
                      {row.before}
                    </span>
                  </div>

                  <div
                    role="cell"
                    className={cn(
                      "relative mt-4 flex items-start gap-3 border-t border-white/10 bg-white/[0.06] px-5 py-4 text-[15.5px] leading-snug font-semibold text-white md:mt-0 md:items-center md:px-7 md:py-6 md:ring-1 md:ring-white/10",
                      "transition-colors duration-300 group-hover:bg-white/[0.1]",
                      i === last ? "md:rounded-b-[22px]" : "md:[clip-path:inset(0_-2px_0_-2px)]",
                    )}
                  >
                    <motion.span
                      className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-500 text-navy-950 md:mt-0"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ type: "spring", stiffness: 420, damping: 18, delay: 0.25 + 0.05 * i }}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </motion.span>
                    <span>
                      <span className="sr-only">With RooftopIQ: </span>
                      {row.after}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </MotionConfig>
  );
}
