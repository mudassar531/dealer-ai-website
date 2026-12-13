"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const events = [
  "AI picked up a sales call on the first ring",
  "Test drive booked for Saturday 10:30 AM",
  "Internet lead answered in 9 seconds",
  "Service visit booked for Tuesday 8:00 AM",
  "Finance question handed to a manager",
  "Review request sent after a sale",
];

/** Compact live ticker for small screens, so the first screen is already moving. */
export function LiveStrip({ className }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);
  const [i, setI] = useState(0);

  useEffect(() => {
    const first = setTimeout(() => setNow(new Date()), 0);
    const clock = setInterval(() => setNow(new Date()), 1000);
    const feed = setInterval(() => setI((x) => (x + 1) % events.length), 2600);
    return () => {
      clearTimeout(first);
      clearInterval(clock);
      clearInterval(feed);
    };
  }, []);

  return (
    <div
      className={`flex items-center gap-3 overflow-hidden rounded-2xl bg-white/[0.06] px-3.5 py-2.5 ring-1 ring-white/10 ${className ?? ""}`}
      aria-label="Live demo activity"
    >
      <span className="flex shrink-0 items-center gap-1.5 text-[11px] font-bold tracking-wide text-brand-300">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
        </span>
        LIVE
      </span>
      <span className="shrink-0 font-display text-[13px] font-semibold text-white tabular-nums" suppressHydrationWarning>
        {now ? now.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit", second: "2-digit" }) : "--:--"}
      </span>
      <span className="relative h-5 min-w-0 flex-1 overflow-hidden text-[13px] text-slate-300">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={i}
            initial={{ y: "110%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            exit={{ y: "-110%", opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
            className="absolute inset-0 truncate"
          >
            {events[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </div>
  );
}
