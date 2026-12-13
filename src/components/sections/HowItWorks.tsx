"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { steps } from "@/data/home";
import { useContent } from "@/components/content/ContentProvider";
import { cn } from "@/lib/utils";

export function HowItWorks({ title }: { title?: string }) {
  const { trial } = useContent();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });
  const [p, setP] = useState(0);
  useMotionValueEvent(progress, "change", setP);

  const reached = (i: number) => p >= i / (steps.length - 1) - 0.04;

  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <SectionHeading
          title={title ?? `Your first ${trial.days} days`}
          subtitle={`The trial runs on your real phones and leads, set up by ${trial.engineers} engineers, so by day ${trial.days} you're looking at your own results.`}
        />

        <div ref={ref} className="relative mt-14">
          {/* The road: a painted lane line that fills in as you scroll */}
          <div className="absolute top-[26px] right-[12.5%] left-[12.5%] hidden lg:block" aria-hidden="true">
            <div className="lot-line text-navy-900/15" />
            <motion.div className="absolute inset-0 origin-left bg-brand-500" style={{ scaleX: progress, height: 3 }} />
          </div>
          <div className="absolute top-2 bottom-2 left-[25px] w-[3px] lg:hidden" aria-hidden="true">
            <div className="h-full w-full bg-[linear-gradient(to_bottom,rgb(12_27_51/0.15)_55%,transparent_0)] bg-[length:3px_28px]" />
            <motion.div className="absolute inset-0 origin-top bg-brand-500" style={{ scaleY: progress }} />
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-6">
            {steps.map((s, i) => {
              const on = reached(i);
              return (
                <li key={s.title} className="group relative flex gap-5 lg:block lg:text-center">
                  <motion.span
                    animate={{ scale: on ? 1 : 0.9 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className={cn(
                      "relative z-10 flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-2xl ring-4 ring-white transition-[background-color,box-shadow] duration-300 group-hover:shadow-[0_0_0_6px_rgb(16_185_129/0.25)] lg:mx-auto",
                      on ? "bg-brand-500 text-navy-950" : "bg-paper text-navy-700",
                    )}
                  >
                    <Icon name={s.icon} className="h-6 w-6" />
                  </motion.span>
                  <div>
                    <p
                      className={cn(
                        "font-display text-sm font-semibold transition-colors lg:mt-5",
                        on ? "text-brand-700" : "text-slate-400",
                      )}
                    >
                      {s.when.replace("14", String(trial.days))}
                    </p>
                    <h3 className="mt-1 text-xl font-bold">{s.title}</h3>
                    <p className="mt-2 max-w-sm text-[15px] leading-relaxed text-slate-600 lg:mx-auto">{s.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>
    </section>
  );
}
