"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { Check } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { Mockup } from "@/components/mockups/ProductMockups";
import { solutions } from "@/data/solutions";
import { cn } from "@/lib/utils";

const ADVANCE_MS = 9000;

export function PlatformTabs() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hovering, setHovering] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const running = auto && !hovering && inView;
  const s = solutions[active];

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % solutions.length), ADVANCE_MS);
    return () => clearTimeout(t);
  }, [running, active]);

  const pick = (i: number) => {
    setAuto(false);
    setActive(i);
  };

  return (
    <section id="platform" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          title="One system from first ring to sold"
          subtitle="Start with the piece you need most. Everything shares one customer record, so a call, a text and a booking all land in the same place."
        />

        <div
          ref={ref}
          className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
        >
          <div
            role="tablist"
            aria-label="Products"
            aria-orientation="vertical"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:col-span-4 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0"
          >
            {solutions.map((x, i) => {
              const on = i === active;
              return (
                <button
                  key={x.slug}
                  role="tab"
                  id={`tab-${x.slug}`}
                  aria-selected={on}
                  aria-controls="platform-panel"
                  onClick={() => pick(i)}
                  className={cn(
                    "group relative flex shrink-0 items-start gap-3 rounded-2xl px-4 py-3 text-left transition-[color,background-color,transform] duration-200 lg:rounded-none lg:border-l-2 lg:px-5 lg:py-4",
                    on
                      ? "bg-navy-900 text-white lg:border-brand-500 lg:bg-transparent lg:text-navy-900"
                      : "bg-paper text-slate-600 hover:text-navy-900 lg:border-navy-900/10 lg:bg-transparent lg:hover:translate-x-1",
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors lg:flex",
                      on ? "bg-brand-500 text-navy-950" : "bg-paper text-navy-700 group-hover:bg-navy-900/5",
                    )}
                  >
                    <Icon name={x.icon} className="h-[18px] w-[18px]" />
                  </span>
                  <span>
                    <span className="block text-[15px] font-semibold whitespace-nowrap lg:whitespace-normal">{x.name}</span>
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.span
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="hidden overflow-hidden text-sm leading-snug text-slate-500 lg:block"
                        >
                          <span className="block pt-1">{x.short}</span>
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </span>
                  {on && auto && (
                    <span className="absolute top-0 -left-0.5 hidden h-full w-0.5 overflow-hidden lg:block" aria-hidden="true">
                      <span
                        key={`${active}-${running}`}
                        className="block w-full origin-top bg-navy-900"
                        style={{
                          height: "100%",
                          animation: running ? `tab-progress ${ADVANCE_MS}ms linear forwards` : "none",
                          transform: running ? undefined : "scaleY(0)",
                        }}
                      />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div id="platform-panel" role="tabpanel" aria-labelledby={`tab-${s.slug}`} className="min-w-0 lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={s.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <Mockup kind={s.mockup} />
                <div className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {s.features.slice(0, 4).map((f) => (
                    <p key={f.title} className="flex gap-2.5 text-[15px] leading-snug text-slate-600">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" strokeWidth={3} />
                      <span>
                        <span className="font-semibold text-navy-900">{f.title}.</span> {f.body}
                      </span>
                    </p>
                  ))}
                </div>
                <Link
                  href={`/solutions/${s.slug}`}
                  className="mt-6 inline-block font-semibold text-navy-900 underline decoration-brand-500 decoration-2 underline-offset-4 hover:decoration-navy-900"
                >
                  How {s.name} works
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
      <style>{`@keyframes tab-progress { from { transform: scaleY(0) } to { transform: scaleY(1) } }`}</style>
    </section>
  );
}
