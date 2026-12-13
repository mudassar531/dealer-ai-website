"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { Mockup } from "@/components/mockups/ProductMockups";
import { solutions } from "@/data/solutions";
import { cn } from "@/lib/utils";

export function PlatformTabs() {
  const [active, setActive] = useState(solutions[0].slug);
  const s = solutions.find((x) => x.slug === active)!;

  return (
    <section id="platform" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="One connected system"
          title="Everything your store needs to answer, follow up and sell"
          subtitle="Pick what you need today and add more later. Every piece shares the same customer record, so nothing falls through the cracks."
        />

        <div
          role="tablist"
          aria-label="Solutions"
          className="mx-auto mt-12 flex max-w-5xl gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible"
        >
          {solutions.map((x) => {
            const on = x.slug === active;
            return (
              <button
                key={x.slug}
                role="tab"
                id={`tab-${x.slug}`}
                aria-selected={on}
                aria-controls={`panel-${x.slug}`}
                onClick={() => setActive(x.slug)}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all",
                  on
                    ? "bg-navy-950 text-white shadow-lg"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900",
                )}
              >
                <Icon name={x.icon} className="h-4 w-4" />
                {x.name}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${s.slug}`}
          aria-labelledby={`tab-${s.slug}`}
          className="mt-10 rounded-[32px] bg-gradient-to-b from-slate-50 to-white p-5 ring-1 ring-slate-200/70 sm:p-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={s.slug}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/30">
                  <Icon name={s.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-2xl font-bold text-slate-900 sm:text-3xl">{s.headline}</h3>
                <p className="mt-4 leading-relaxed text-slate-600">{s.subhead}</p>
                <ul className="mt-6 space-y-3">
                  {s.features.slice(0, 4).map((f) => (
                    <li key={f.title} className="flex gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      <span className="text-[15px] text-slate-700">
                        <span className="font-semibold text-slate-900">{f.title}.</span> {f.body}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/solutions/${s.slug}`}
                  className="mt-7 inline-flex items-center gap-1.5 font-semibold text-brand-600 hover:text-brand-700"
                >
                  Explore {s.name} <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="lg:col-span-7">
                <Mockup kind={s.mockup} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>
    </section>
  );
}
