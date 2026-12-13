"use client";

import { motion } from "motion/react";
import { PlayCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { NightShift } from "@/components/hero/NightShift";
import { Tilt } from "@/components/ui/Tilt";
import { primaryCta, trial } from "@/config/site";

const headline = ["Your store closes at 8.", "Your customers don't."];
const ease = [0.2, 0.7, 0.2, 1] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />
      {/* Roofline silhouette: the brand mark, scaled up into the background */}
      <svg
        className="pointer-events-none absolute -right-40 -bottom-24 w-[900px] text-white/[0.035]"
        viewBox="0 0 48 30"
        aria-hidden="true"
      >
        <path d="M2 28 24 8 46 28" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>

      <Container className="relative grid grid-cols-1 items-center gap-14 pt-14 pb-20 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pt-24 lg:pb-28">
        <div className="lg:col-span-7">
          <h1 className="text-[2.7rem] leading-[1.02] font-bold text-white sm:text-6xl lg:text-[4.6rem]">
            {headline.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.8, delay: 0.1 + i * 0.12, ease }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45, ease }}
          >
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300 sm:text-xl">
              RooftopIQ answers every sales and service call, replies to every lead in seconds and books the
              appointment into your CRM, all night and all weekend. Try it free for {trial.days} days with{" "}
              {trial.engineers} engineers who set it up with you.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={primaryCta.href} size="lg">
                {primaryCta.label}
              </ButtonLink>
              <ButtonLink href="/demo#voice" size="lg" variant="outlineLight">
                <PlayCircle className="h-5 w-5" /> Listen in on a call
              </ButtonLink>
            </div>

            <dl className="mt-10 flex flex-wrap gap-x-9 gap-y-4 border-t border-white/10 pt-6">
              {[
                ["5 years", "in the automotive industry"],
                ["10 years", "of software development worldwide"],
                ["Meta + Google", "ads run and sold, hands-on"],
              ].map(([v, k]) => (
                <div key={k} className="pop-sm">
                  <dt className="sr-only">{k}</dt>
                  <dd className="font-display text-xl font-bold text-brand-400">{v}</dd>
                  <dd className="text-[13px] text-slate-400">{k}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </div>

        <motion.div
          className="lg:col-span-5"
          initial={{ opacity: 0, y: 30, rotate: 1.5 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease }}
        >
          <Tilt max={5}>
            <NightShift />
          </Tilt>
        </motion.div>
      </Container>
    </section>
  );
}
