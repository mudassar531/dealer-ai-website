"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { agents } from "@/data/home";
import { cn } from "@/lib/utils";

const ease = [0.2, 0.7, 0.2, 1] as const;
const TICK_MS = 2800;
const line = "flex items-start gap-3 text-[14.5px] leading-snug text-slate-200";
const chip = "mt-px shrink-0 rounded-md bg-white/[0.07] px-1.5 py-0.5 font-mono text-[11.5px] text-brand-300 tabular-nums";

/** Bento layout: two wide cards on top, three below. */
const spans = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];

function ShiftTicker({ feed, offset, running }: { feed: (typeof agents)[number]["feed"]; offset: number; running: boolean }) {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!running || reduce) return;
    let interval: ReturnType<typeof setInterval> | undefined;
    // Stagger the cards so they don't all tick at the same moment.
    const start = setTimeout(
      () => {
        setI((n) => (n + 1) % feed.length);
        interval = setInterval(() => setI((n) => (n + 1) % feed.length), TICK_MS);
      },
      TICK_MS + offset * 450,
    );
    return () => {
      clearTimeout(start);
      if (interval) clearInterval(interval);
    };
  }, [running, reduce, feed.length, offset]);

  const item = feed[i];
  return (
    <div className="mt-6 rounded-xl bg-navy-950/70 p-4 ring-1 ring-white/10">
      <div className="flex items-center justify-between text-[11.5px] font-semibold tracking-wide text-slate-500 uppercase">
        <span>Sample shift</span>
        <span className="flex gap-1" aria-hidden="true">
          {feed.map((_, k) => (
            <span
              key={k}
              className={cn("h-1 w-4 rounded-full transition-colors duration-300", k === i ? "bg-brand-400" : "bg-white/10")}
            />
          ))}
        </span>
      </div>
      <div className="relative mt-2.5 grid overflow-hidden">
        {/* Invisible copies reserve the height of the longest line, so the card never jumps. */}
        {feed.map((f, k) => (
          <p key={k} className={cn(line, "invisible [grid-area:1/1]")} aria-hidden="true">
            <span className={chip}>{f.time}</span>
            <span>{f.text}</span>
          </p>
        ))}
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.p
            key={i}
            className={cn(line, "absolute inset-0")}
            initial={{ y: 26, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -26, opacity: 0 }}
            transition={{ duration: 0.4, ease }}
          >
            <span className={chip}>{item.time}</span>
            <span>{item.text}</span>
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

/**
 * "Your AI team": the product presented as one specialist agent per department,
 * each card ticking through a sample shift while the section is on screen.
 */
export function AiTeam() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.2 });

  return (
    <MotionConfig reducedMotion="user">
      <section id="ai-team" className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28">
        <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative">
          <p className="mb-4 text-[13px] font-semibold tracking-[0.18em] text-brand-400 uppercase">Your AI team</p>
          <SectionHeading
            tone="dark"
            title="One AI agent for every department"
            subtitle="Five specialists that share one customer record. Each works its own lane, hands off to your people when a human should take over, and writes everything into your CRM."
          />

          <div ref={ref} className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {agents.map((a, idx) => (
              <motion.article
                key={a.key}
                className={cn(
                  "group relative flex flex-col overflow-hidden rounded-[22px] bg-white/[0.04] p-6 ring-1 ring-white/10 transition-[background-color,box-shadow] duration-300 hover:bg-white/[0.07] hover:ring-brand-400/40 sm:p-7",
                  spans[idx],
                  idx === agents.length - 1 && "sm:col-span-2",
                )}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (idx % 3) * 0.08, ease }}
              >
                {/* soft glow that follows the card on hover */}
                <div
                  className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-brand-500/0 blur-3xl transition-colors duration-500 group-hover:bg-brand-500/20"
                  aria-hidden="true"
                />
                <div className="relative flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 text-navy-950 transition-transform duration-300 group-hover:-rotate-6">
                      <Icon name={a.icon} className="h-6 w-6" strokeWidth={2} />
                    </span>
                    <div>
                      <h3 className="text-xl font-bold text-white">{a.name}</h3>
                      <p className="text-[13.5px] text-slate-400">{a.department}</p>
                    </div>
                  </div>
                  <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-brand-500/10 px-2.5 py-1 text-[11.5px] font-semibold text-brand-300 ring-1 ring-brand-400/25">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inset-0 animate-ping-slow rounded-full bg-brand-400" />
                      <span className="relative h-1.5 w-1.5 rounded-full bg-brand-400" />
                    </span>
                    On shift
                  </span>
                </div>

                <p className="relative mt-5 text-[15.5px] leading-relaxed text-slate-300">{a.summary}</p>

                <ul className="relative mt-4 flex flex-wrap gap-2">
                  {a.tasks.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-white/[0.06] px-3 py-1 text-[13px] text-slate-200 ring-1 ring-white/10"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="relative mt-auto">
                  <ShiftTicker feed={a.feed} offset={idx} running={inView} />
                  <Link
                    href={a.href}
                    className="mt-5 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-brand-300 transition-colors hover:text-brand-200"
                  >
                    How the {a.name} works
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </Container>
      </section>
    </MotionConfig>
  );
}
