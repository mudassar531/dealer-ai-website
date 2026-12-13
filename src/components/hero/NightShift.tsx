"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { CalendarCheck, PhoneIncoming } from "lucide-react";
import { Waveform } from "@/components/mockups/primitives";
import { cn } from "@/lib/utils";

type Line = { who: "caller" | "ai"; text: string };
type Scenario = { caller: string; line: string; lines: Line[]; booking: { when: string; what: string } };

const scenarios: Scenario[] = [
  {
    caller: "(214) 555-0148",
    line: "Sales line",
    lines: [
      { who: "caller", text: "Hi, is the silver RAV4 XLE on your website still there?" },
      { who: "ai", text: "It is. Stock R4821, 12 miles. Want to see it Saturday?" },
      { who: "caller", text: "Saturday morning works." },
      { who: "ai", text: "Booked for 10:30 with Marcus. Texting you the details now." },
    ],
    booking: { when: "Sat 10:30 AM", what: "Test drive, RAV4 XLE" },
  },
  {
    caller: "(469) 555-0193",
    line: "Service line",
    lines: [
      { who: "caller", text: "My check engine light came on. Can I bring my Camry in?" },
      { who: "ai", text: "Yes. Tuesday at 8:00 AM is open. Will you wait, or need a loaner?" },
      { who: "caller", text: "I'll wait." },
      { who: "ai", text: "You're set for Tuesday at 8:00. I'll send a reminder Monday." },
    ],
    booking: { when: "Tue 8:00 AM", what: "Diagnostic, Camry SE" },
  },
  {
    caller: "(972) 555-0122",
    line: "Sales line",
    lines: [
      { who: "caller", text: "What would you give me for my 2019 Silverado?" },
      { who: "ai", text: "A manager confirms it in a 15-minute appraisal. Tomorrow at 5:45?" },
      { who: "caller", text: "Perfect, see you then." },
      { who: "ai", text: "Done. Appraisal tomorrow at 5:45 PM. Address is on its way." },
    ],
    booking: { when: "Mon 5:45 PM", what: "Trade appraisal, Silverado" },
  },
];

type Phase = "ringing" | "talking" | "booked";

const CHAR_MS = 24;
const LINE_PAUSE_MS = 650;
const RING_MS = 1300;
const BOOKED_MS = 2600;

function formatClock(totalMinutes: number) {
  const m = totalMinutes % (24 * 60);
  const h24 = Math.floor(m / 60);
  const mm = String(m % 60).padStart(2, "0");
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${mm} ${suffix}`;
}

const START_MIN = 21 * 60 + 41; // 9:41 PM

export function NightShift({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [reduced, setReduced] = useState(false);

  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>("ringing");
  const [lineIdx, setLineIdx] = useState(0);
  const [chars, setChars] = useState(0);
  const [clock, setClock] = useState(START_MIN);
  const [answered, setAnswered] = useState(11);
  const [bookedCount, setBookedCount] = useState(6);
  const [booked, setBooked] = useState<(Scenario["booking"] & { id: number })[]>([
    { id: 2, when: "Sat 9:00 AM", what: "Test drive, Tacoma TRD" },
    { id: 1, when: "Mon 7:30 AM", what: "Oil change + rotation" },
  ]);
  const nextId = useRef(3);

  const sc = scenarios[idx];

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => {
      setReduced(true);
      setPhase("booked");
      setLineIdx(sc.lines.length - 1);
      setChars(sc.lines[sc.lines.length - 1].text.length);
    }, 0);
    return () => clearTimeout(t);
    // run once on mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // The clock keeps running through the night.
  useEffect(() => {
    if (reduced || !inView) return;
    const id = setInterval(() => setClock((c) => c + 1), 1600);
    return () => clearInterval(id);
  }, [reduced, inView]);

  // Call script state machine.
  useEffect(() => {
    if (reduced || !inView) return;
    let t: ReturnType<typeof setTimeout>;
    if (phase === "ringing") {
      t = setTimeout(() => {
        setPhase("talking");
        setLineIdx(0);
        setChars(0);
      }, RING_MS);
    } else if (phase === "talking") {
      const line = sc.lines[lineIdx];
      if (chars < line.text.length) {
        t = setTimeout(() => setChars((c) => Math.min(line.text.length, c + 2)), CHAR_MS * 2);
      } else if (lineIdx < sc.lines.length - 1) {
        t = setTimeout(() => {
          setLineIdx((l) => l + 1);
          setChars(0);
        }, LINE_PAUSE_MS);
      } else {
        t = setTimeout(() => {
          setPhase("booked");
          setAnswered((a) => a + 1);
          setBookedCount((n) => n + 1);
          const id = nextId.current++;
          setBooked((b) => [{ ...sc.booking, id }, ...b].slice(0, 3));
        }, 500);
      }
    } else {
      t = setTimeout(() => {
        setIdx((i) => (i + 1) % scenarios.length);
        setClock((c) => c + 14);
        setPhase("ringing");
        setLineIdx(0);
        setChars(0);
      }, BOOKED_MS);
    }
    return () => clearTimeout(t);
  }, [phase, lineIdx, chars, sc, reduced, inView]);

  const visibleLines = phase === "ringing" ? [] : sc.lines.slice(0, lineIdx + 1);
  const speaking = phase === "talking" ? sc.lines[lineIdx].who : null;

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden rounded-[28px] bg-navy-950 text-white shadow-[0_40px_90px_-30px_rgb(0_0_0/0.7)] ring-1 ring-white/10",
        className,
      )}
      aria-label="Animated example: an AI voice agent answering after-hours dealership calls"
      role="img"
    >
      <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Store status + clock */}
      <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-3.5">
        <span className="flex items-center gap-2 text-[13px] text-slate-300">
          <span className="h-2 w-2 rounded-full bg-rose-400" />
          Showroom closed at 8:00 PM
        </span>
        <span className="font-display text-lg font-semibold tabular-nums" style={{ fontVariationSettings: '"opsz" 24' }}>
          {formatClock(clock)}
        </span>
      </div>

      {/* Current call */}
      <div className="relative px-5 pt-4 pb-5">
        <div className="flex items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-brand-500/15 text-brand-400">
            <PhoneIncoming className="h-[18px] w-[18px]" />
            {phase !== "booked" && <span className="absolute inset-0 animate-ping-slow rounded-full bg-brand-400/30" />}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-semibold tabular-nums">{sc.caller}</p>
            <p className="text-[12.5px] text-slate-400">{sc.line}</p>
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={phase}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className={cn(
                "rounded-full px-2.5 py-1 text-[12px] font-semibold",
                phase === "ringing" && "bg-amber-400/15 text-amber-200",
                phase === "talking" && "bg-brand-400/15 text-brand-300",
                phase === "booked" && "bg-white/10 text-slate-200",
              )}
            >
              {phase === "ringing" ? "Ringing" : phase === "talking" ? "AI answering" : "Call ended"}
            </motion.span>
          </AnimatePresence>
        </div>

        <Waveform
          className="mt-4 h-6"
          bars={34}
          active={!!speaking}
          barClassName={speaking === "caller" ? "bg-slate-300" : "bg-brand-400"}
        />

        <div className="relative mt-4 flex min-h-[212px] flex-col justify-start gap-2">
          {phase === "ringing" && (
            <p className="text-[13px] text-slate-400">Picking up on the first ring…</p>
          )}
          {visibleLines.map((l, i) => {
            const isCurrent = i === lineIdx && phase === "talking";
            const text = isCurrent ? l.text.slice(0, chars) : l.text;
            return (
              <motion.p
                key={`${idx}-${i}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className={cn(
                  "max-w-[88%] rounded-2xl px-3.5 py-2 text-[13.5px] leading-snug",
                  l.who === "ai"
                    ? "self-end rounded-br-md bg-brand-500 text-navy-950"
                    : "self-start rounded-bl-md bg-white/10 text-slate-100",
                )}
              >
                {text}
                {isCurrent && chars < l.text.length && <span className="ml-0.5 animate-blink">▍</span>}
              </motion.p>
            );
          })}

          <AnimatePresence>
            {phase === "booked" && (
              <motion.div
                key={`stamp-${idx}`}
                initial={{ opacity: 0, scale: 1.8, rotate: -18 }}
                animate={{ opacity: 1, scale: 1, rotate: -9 }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                transition={{ type: "spring", stiffness: 420, damping: 18 }}
                className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 rounded-lg border-[3px] border-signal-400 px-4 py-1.5 font-display text-2xl font-extrabold tracking-wider text-signal-400 uppercase"
                style={{ fontVariationSettings: '"wdth" 80' }}
              >
                Booked
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Tonight so far */}
      <div className="relative border-t border-white/10 bg-white/[0.03] px-5 py-4">
        <div className="flex gap-6">
          <Counter label="Calls answered since close" value={answered} />
          <Counter label="Booked tonight" value={bookedCount} />
        </div>
        <ul className="mt-3 space-y-1.5">
          <AnimatePresence initial={false}>
            {booked.map((b) => (
              <motion.li
                key={b.id}
                layout
                initial={{ opacity: 0, x: -14, height: 0 }}
                animate={{ opacity: 1, x: 0, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
                className="flex items-center gap-2.5 overflow-hidden text-[13px]"
              >
                <CalendarCheck className="h-4 w-4 shrink-0 text-brand-400" />
                <span className="w-24 shrink-0 font-semibold tabular-nums">{b.when}</span>
                <span className="truncate text-slate-300">{b.what}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </div>
  );
}

function Counter({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="relative h-8 overflow-hidden font-display text-[26px] leading-8 font-bold tabular-nums">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ y: "100%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
            className="block"
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>
      <p className="text-[12px] text-slate-400">{label}</p>
    </div>
  );
}
