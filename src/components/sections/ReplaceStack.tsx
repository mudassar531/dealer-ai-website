"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Check, Plug } from "lucide-react";
import { LogoMark } from "@/components/layout/Logo";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { stack, toolIcons, toolLogos } from "@/data/home";
import { useContent } from "@/components/content/ContentProvider";
import { cn } from "@/lib/utils";

const STEP_MS = 380;

export function ReplaceStack() {
  const { trial } = useContent();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const [done, setDone] = useState(0); // rows already "handled"

  useEffect(() => {
    if (!inView || done >= stack.length) return;
    const t = setTimeout(() => setDone((d) => d + 1), done === 0 ? 500 : STEP_MS);
    return () => clearTimeout(t);
  }, [inView, done]);

  const builtIn = stack.filter((r) => r.mode === "built-in");
  const toolCount = builtIn.reduce((n, r) => n + r.tools.length, 0);
  const handledBuiltIn = stack.slice(0, done).filter((r) => r.mode === "built-in");
  const remaining = toolCount - handledBuiltIn.reduce((n, r) => n + r.tools.length, 0);

  return (
    <section id="replace" className="bg-paper py-20 sm:py-28">
      <Container>
        <SectionHeading
          title="Eleven jobs. One front desk."
          subtitle="Most stores pay separate vendors for texting, chat, call tracking, reviews, BDC campaigns and ads. RooftopIQ does that work in one place and plugs into the CRM and scheduler you keep."
        />

        <div ref={ref} className="mt-12 overflow-hidden rounded-[24px] bg-white ring-1 ring-navy-900/10">
          {/* Column headings */}
          <div className="hidden grid-cols-12 gap-6 border-b-2 border-navy-900 px-7 py-4 text-[13px] font-semibold text-slate-500 md:grid">
            <span className="col-span-3">The job</span>
            <span className="col-span-4">What stores use today</span>
            <span className="col-span-5 flex items-center gap-2 text-navy-900">
              <LogoMark className="h-5 w-5" /> With RooftopIQ
            </span>
          </div>

          <ul className="divide-y divide-navy-900/10">
            {stack.map((row, i) => {
              const handled = i < done;
              const plugs = row.mode === "plugs-in";
              return (
                <li key={row.job} className="pop-row grid gap-3 px-5 py-5 sm:px-7 md:grid-cols-12 md:items-center md:gap-6">
                  <p className="font-display text-[17px] font-semibold text-navy-900 md:col-span-3">{row.job}</p>

                  <div className="flex flex-wrap gap-2 md:col-span-4">
                    {row.tools.map((t) => {
                      const logo = toolLogos[t];
                      const icon = toolIcons[t];
                      return (
                        <span
                          key={t}
                          className="inline-flex items-center gap-2 rounded-lg bg-paper py-1 pr-3 pl-1 text-[13.5px] font-medium text-navy-800 ring-1 ring-navy-900/[0.06]"
                        >
                          {logo ? (
                            <Image
                              src={`/logos/vendors/${logo}.png`}
                              alt=""
                              width={22}
                              height={22}
                              className="h-[22px] w-[22px] shrink-0 rounded-[5px] bg-white object-contain"
                            />
                          ) : (
                            <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-[5px] bg-white text-slate-500 ring-1 ring-navy-900/10">
                              {icon && <Icon name={icon} className="h-3.5 w-3.5" />}
                            </span>
                          )}
                          {t}
                        </span>
                      );
                    })}
                    {handled && !plugs && <span className="sr-only">(replaced)</span>}
                  </div>

                  <motion.div
                    className="flex items-start gap-3 md:col-span-5"
                    initial={{ opacity: 0, x: 18 }}
                    animate={handled ? { opacity: 1, x: 0 } : { opacity: 0, x: 18 }}
                    transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
                        plugs ? "bg-navy-900 text-white" : "bg-brand-500 text-navy-950",
                      )}
                    >
                      {plugs ? <Plug className="h-3.5 w-3.5" /> : <Check className="h-3.5 w-3.5" strokeWidth={3} />}
                    </span>
                    <span className="text-[15px] leading-snug text-slate-700">
                      <span
                        className={cn(
                          "mb-1 block text-[12px] font-semibold whitespace-nowrap",
                          plugs ? "text-navy-600" : "text-brand-700",
                        )}
                      >
                        {plugs ? "Plugs into what you have" : "Built in"}
                      </span>
                      {row.withUs}
                    </span>
                  </motion.div>
                </li>
              );
            })}
          </ul>

          {/* Tally */}
          <div className="grid gap-6 bg-navy-900 px-5 py-6 text-white sm:px-7 md:grid-cols-12 md:items-center">
            <div className="md:col-span-7">
              <p className="font-display text-2xl font-bold sm:text-3xl">
                <motion.span key={remaining} initial={{ y: -8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="inline-block tabular-nums">
                  {remaining}
                </motion.span>{" "}
                {remaining === 1 ? "tool" : "tools"} left to juggle
              </p>
              <p className="mt-1 text-[15px] text-slate-300">
                {toolCount} separate products across {builtIn.length} jobs, handled by one platform and {trial.engineers} engineers who set it
                up with you.
              </p>
            </div>
            <p className="text-sm leading-relaxed text-slate-400 md:col-span-5">
              Product names belong to their owners and are listed only to show what stores commonly use. Whether you can
              cancel a contract depends on your agreement with that vendor.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
