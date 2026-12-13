"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Check } from "lucide-react";
import { engineers, trialEquipment } from "@/data/trial";
import { LogoMark } from "@/components/layout/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { useContent } from "@/components/content/ContentProvider";
import { ctaLabels } from "@/lib/content-schema";
import { cn } from "@/lib/utils";

/** A dealership window sticker, repurposed as the trial offer. */
export function TrialSticker({ className }: { className?: string }) {
  const content = useContent();
  const { trial } = content;
  const primaryCta = ctaLabels(content);
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[22px] bg-white text-navy-900 shadow-[0_40px_80px_-30px_rgb(7_18_36/0.5)] ring-1 ring-navy-900/15",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-4 bg-navy-900 px-6 py-4 text-white">
        <span className="flex items-center gap-2.5">
          <LogoMark className="h-7 w-7" variant="emerald" />
          <span className="font-display text-lg font-bold">RooftopIQ trial</span>
        </span>
        <span className="rounded-md bg-signal-400 px-2.5 py-1 font-display text-sm font-bold text-navy-950">
          {trial.days} days free
        </span>
      </div>

      <div className="px-6 pt-5 pb-6">
        <dl className="space-y-2 text-[15px]">
          <StickerRow label="Price during the trial" value="$0" />
          <StickerRow label="Engineers assigned to your store" value={String(trial.engineers)} />
          <StickerRow label="Set up on" value="Your real phones and CRM" />
          <StickerRow
            label="After the trial"
            value={
              content.pricing.showPrices ? (
                <a href="/pricing" className="text-brand-700 underline underline-offset-2">
                  See plans
                </a>
              ) : (
              <motion.span
                initial={{ opacity: 0, scale: 2, rotate: -16 }}
                whileInView={{ opacity: 1, scale: 1, rotate: -5 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ type: "spring", stiffness: 420, damping: 15, delay: 0.3 }}
                className="inline-block rounded-md border-2 border-rose-500 px-2 py-0.5 font-display text-[13px] font-bold tracking-wide text-rose-600 uppercase"
                style={{ fontVariationSettings: '"wdth" 80' }}
              >
                Coming soon
              </motion.span>
              )
            }
          />
        </dl>

        <p className="mt-6 font-display text-sm font-semibold text-slate-500">Standard equipment</p>
        <ul className="mt-2 grid gap-1.5">
          {trialEquipment.map((e) => (
            <li key={e} className="flex gap-2.5 text-[15px] leading-snug">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" strokeWidth={3} />
              {e}
            </li>
          ))}
        </ul>

        <p className="mt-6 font-display text-sm font-semibold text-slate-500">Your engineering team, one-on-one</p>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          {engineers.map((en) => (
            <div key={en.title} className="pop rounded-xl bg-paper p-3.5">
              <en.icon className="h-5 w-5 text-navy-700" />
              <p className="mt-2 text-[14.5px] font-semibold">{en.title}</p>
              <p className="mt-1 text-[13.5px] leading-snug text-slate-600">{en.body}</p>
            </div>
          ))}
        </div>

        <ButtonLink href={primaryCta.href} size="lg" className="mt-6 w-full">
          {primaryCta.label}
        </ButtonLink>
      </div>


    </div>
  );
}

function StickerRow({ label, value, muted }: { label: string; value: ReactNode; muted?: boolean }) {
  return (
    <div className="flex items-baseline gap-2">
      <dt className="shrink-0 text-slate-600">{label}</dt>
      <span className="mb-1 min-w-4 flex-1 border-b-2 border-dotted border-navy-900/20" aria-hidden="true" />
      <dd className={cn("shrink-0 text-right font-semibold", muted ? "text-slate-400" : "text-navy-900")}>{value}</dd>
    </div>
  );
}
