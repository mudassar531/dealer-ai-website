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

function formatTime(d: Date) {
  return d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit", second: "2-digit" });
}

/** Typical dealership hours: Mon–Sat 9 AM–8 PM in the visitor's own timezone. */
function storeState(d: Date | null) {
  if (!d) return { open: false, label: "Showroom closed at 8:00 PM" };
  const day = d.getDay();
  const h = d.getHours() + d.getMinutes() / 60;
  if (day >= 1 && day <= 6 && h >= 9 && h < 20) return { open: true, label: "Showroom open, every rep is on another call" };
  if (day === 0) return { open: false, label: "Showroom closed today" };
  if (h < 9) return { open: false, label: "Showroom opens at 9:00 AM" };
  return { open: false, label: "Showroom closed at 8:00 PM" };
}

export function NightShift({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [reduced, setReduced] = useState(false);

  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>("ringing");
  const [lineIdx, setLineIdx] = useState(0);
  const [chars, setChars] = useState(0);
  const [now, setNow] = useState<Date | null>(null);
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

  // A real clock in the visitor's own timezone, ticking every second.
  useEffect(() => {
    const first = setTimeout(() => setNow(new Date()), 0);
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => {
      clearTimeout(first);
      clearInterval(id);
    };
  }, []);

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
        setPhase("ringing");
        setLineIdx(0);
        setChars(0);
      }, BOOKED_MS);
    }
    return () => clearTimeout(t);
  }, [phase, lineIdx, chars, sc, reduced, inView]);

  const store = storeState(now);
  const visibleLines = phase === "ringing" ? [] : sc.lines.slice(0, lineIdx + 1);
  const speaking = phase === "talking" ? sc.lines[lineIdx].who : null;

  return (
    <div
      ref={ref}
      className={cn(
        "relative overflow-hidden rounded-[28px] bg-navy-950 text-white shadow-[0_40px_90px_-30px_rgb(0_0_0/0.7)] ring-1 ring-white/10",
        className,
      )}
      aria-label="Live demo: an AI voice agent answering dealership calls, shown on your own clock"
      role="img"
    >
      <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Store status + clock */}
      <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-3.5">
        <span className="flex min-w-0 items-center gap-2 text-[13px] text-slate-300">
          <span className={cn("h-2 w-2 shrink-0 rounded-full", store.open ? "bg-amber-400" : "bg-rose-400")} />
          <span className="truncate">{store.label}</span>
        </span>
        <span
          className="shrink-0 pl-3 font-display text-lg font-semibold tabular-nums"
          style={{ fontVariationSettings: '"opsz" 24' }}
          data-live-clock
          suppressHydrationWarning
        >
          {now ? formatTime(now) : "--:--"}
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
            <p className="text-[12.5px] text-slate-400">{store.open ? `${sc.line}, overflow` : sc.line}</p>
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
          <Counter label={store.open ? "Overflow calls answered today" : "Calls answered since close"} value={answered} />
          <Counter label={store.open ? "Booked today" : "Booked tonight"} value={bookedCount} />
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
        <p className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-400" />
          </span>
          Live demo with sample calls, running on your clock
        </p>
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
