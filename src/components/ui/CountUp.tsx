"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

/**
 * Counts a figure up from zero the first time it scrolls into view.
 * Works on text like "5 years", "14" or "$0"; text without a number is shown as is.
 */
export function CountUp({ text, duration = 1.2 }: { text: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const match = text.match(/^(\D*?)(\d+)(.*)$/);
  const hasNumber = Boolean(match);
  const target = match ? Number(match[2]) : 0;
  const [n, setN] = useState(target);
  const started = useRef(false);

  useEffect(() => {
    if (!hasNumber || !inView || reduce || started.current || target === 0) return;
    started.current = true;
    const controls = animate(0, target, {
      duration,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => {
      controls.stop();
      setN(target);
    };
  }, [inView, reduce, target, duration, hasNumber]);

  if (!match) return <span ref={ref}>{text}</span>;
  return (
    <span ref={ref} className="tabular-nums">
      {match[1]}
      {n}
      {match[3]}
    </span>
  );
}
