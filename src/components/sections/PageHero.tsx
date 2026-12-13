"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Container } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

const ease = [0.2, 0.7, 0.2, 1] as const;

export function PageHero({
  title,
  subtitle,
  children,
  className,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden bg-navy-900 text-white", className)}>
      <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <svg
        className="pointer-events-none absolute -right-32 -bottom-20 w-[720px] text-white/[0.035]"
        viewBox="0 0 48 30"
        aria-hidden="true"
      >
        <path d="M2 28 24 8 46 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
      <Container className="relative py-16 sm:py-24">
        <h1 className="max-w-4xl overflow-hidden pb-1 text-[2.5rem] leading-[1.05] font-bold text-white sm:text-6xl">
          <motion.span className="block" initial={{ y: "105%" }} animate={{ y: "0%" }} transition={{ duration: 0.75, ease }}>
            {title}
          </motion.span>
        </h1>
        {(subtitle || children) && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.25, ease }}>
            {subtitle && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300 sm:text-xl">{subtitle}</p>}
            {children}
          </motion.div>
        )}
      </Container>
    </section>
  );
}
