"use client";

import { useEffect, useId, useState } from "react";
import { animate, useMotionValue } from "motion/react";
import { ChevronDown, Info } from "lucide-react";
import { cn, formatNumber, formatUSD } from "@/lib/utils";

type Field = {
  key: keyof State;
  label: string;
  min: number;
  max: number;
  step: number;
  suffix?: string;
  prefix?: string;
  help?: string;
};

type State = {
  calls: number;
  missedPct: number;
  leads: number;
  slowPct: number;
  recoverPct: number;
  apptRate: number;
  closeRate: number;
  gross: number;
};

const defaults: State = {
  calls: 500,
  missedPct: 20,
  leads: 300,
  slowPct: 35,
  recoverPct: 70,
  apptRate: 20,
  closeRate: 25,
  gross: 3000,
};

const mainFields: Field[] = [
  { key: "calls", label: "Inbound sales calls per month", min: 50, max: 5000, step: 50 },
  {
    key: "missedPct",
    label: "Calls missed, abandoned or sent to voicemail",
    min: 0,
    max: 60,
    step: 1,
    suffix: "%",
    help: "Your phone system or call-tracking reports usually show this.",
  },
  { key: "leads", label: "Internet leads per month", min: 0, max: 3000, step: 25 },
  {
    key: "slowPct",
    label: "Leads not answered within 15 minutes",
    min: 0,
    max: 100,
    step: 1,
    suffix: "%",
    help: "Include after-hours and weekend leads.",
  },
];

const assumptionFields: Field[] = [
  {
    key: "recoverPct",
    label: "Missed opportunities AI turns into a conversation",
    min: 0,
    max: 100,
    step: 5,
    suffix: "%",
  },
  { key: "apptRate", label: "Conversations that book an appointment", min: 0, max: 60, step: 1, suffix: "%" },
  { key: "closeRate", label: "Appointments that buy a vehicle", min: 0, max: 60, step: 1, suffix: "%" },
  { key: "gross", label: "Average gross profit per unit (front + back)", min: 500, max: 8000, step: 100, prefix: "$" },
];

export function RoiCalculator({ className }: { className?: string }) {
  const [s, setS] = useState<State>(defaults);
  const [showAssumptions, setShowAssumptions] = useState(false);

  const missed = s.calls * (s.missedPct / 100) + s.leads * (s.slowPct / 100);
  const recovered = missed * (s.recoverPct / 100);
  const appts = recovered * (s.apptRate / 100);
  const units = appts * (s.closeRate / 100);
  const monthly = units * s.gross;

  const funnel = [
    { label: "Missed or slow opportunities", value: missed },
    { label: "Conversations recovered by AI", value: recovered },
    { label: "Extra appointments", value: appts },
    { label: "Extra vehicles sold", value: units },
  ];
  const max = Math.max(missed, 1);

  const set = (k: keyof State, v: number) => setS((prev) => ({ ...prev, [k]: v }));

  return (
    <div className={cn("grid overflow-hidden rounded-[24px] bg-white ring-1 ring-navy-900/10 lg:grid-cols-2", className)}>
      <div className="p-6 sm:p-8">
        <h3 className="font-display text-xl font-bold text-navy-900">Your store&apos;s numbers</h3>
        <p className="mt-1 text-sm text-slate-500">Move the sliders or type your own figures.</p>
        <div className="mt-6 space-y-6">
          {mainFields.map((f) => (
            <SliderField key={f.key} field={f} value={s[f.key]} onChange={(v) => set(f.key, v)} />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowAssumptions((v) => !v)}
          className="mt-7 flex w-full items-center justify-between rounded-xl bg-paper px-4 py-3 text-left text-sm font-semibold text-navy-800 ring-1 ring-navy-900/10 hover:bg-navy-900/5"
          aria-expanded={showAssumptions}
        >
          Conversion assumptions (editable)
          <ChevronDown className={cn("h-4 w-4 transition-transform", showAssumptions && "rotate-180")} />
        </button>
        {showAssumptions && (
          <div className="mt-5 space-y-6">
            {assumptionFields.map((f) => (
              <SliderField key={f.key} field={f} value={s[f.key]} onChange={(v) => set(f.key, v)} />
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-col bg-navy-900 p-6 text-white sm:p-8">
        <p className="text-sm font-medium text-slate-400">Estimated extra gross profit</p>
        <p className="mt-2 font-display text-5xl font-bold tracking-tight tabular-nums sm:text-6xl">
          <AnimatedNumber value={monthly} format={formatUSD} />
          <span className="ml-2 text-lg font-semibold text-slate-400">/ month</span>
        </p>
        <p className="mt-2 text-slate-300">
          About{" "}
          <span className="font-semibold text-white">
            <AnimatedNumber value={monthly * 12} format={formatUSD} />
          </span>{" "}
          a year
        </p>

        <ul className="mt-8 space-y-4" aria-label="Opportunity funnel">
          {funnel.map((row) => (
            <li
              key={row.label}
              className="group"
              title={`${row.label}: ${formatNumber(row.value, row.value < 10 ? 1 : 0)} per month`}
            >
              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span className="text-slate-300">{row.label}</span>
                <span className="font-semibold text-white tabular-nums">
                  {formatNumber(row.value, row.value < 10 ? 1 : 0)}
                </span>
              </div>
              <div className="mt-2 h-2.5 rounded-full bg-white/10">
                <div
                  className="h-2.5 rounded-full bg-brand-400 transition-[width] duration-500 group-hover:bg-brand-300"
                  style={{ width: `${Math.max((row.value / max) * 100, row.value > 0 ? 1.5 : 0)}%` }}
                />
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-auto flex gap-2 pt-8 text-xs leading-relaxed text-slate-400">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          An estimate based only on the numbers and assumptions above, not a promise of results. Your actual
          results depend on your market, inventory, pricing and team.
        </p>
      </div>
    </div>
  );
}

function SliderField({ field, value, onChange }: { field: Field; value: number; onChange: (v: number) => void }) {
  const id = useId();
  const pct = ((value - field.min) / (field.max - field.min)) * 100;
  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={id} className="text-sm font-medium text-navy-800">
          {field.label}
        </label>
        <div className="flex items-center rounded-lg bg-paper px-2 ring-1 ring-navy-900/15 focus-within:ring-2 focus-within:ring-brand-500">
          {field.prefix && <span className="text-sm text-slate-500">{field.prefix}</span>}
          <input
            type="number"
            inputMode="numeric"
            aria-label={`${field.label} value`}
            min={field.min}
            max={field.max}
            step={field.step}
            value={value}
            onChange={(e) => {
              const n = Number(e.target.value);
              if (!Number.isNaN(n)) onChange(Math.max(field.min, Math.min(field.max, n)));
            }}
            className="w-16 bg-transparent py-1 text-right text-sm font-semibold text-navy-900 tabular-nums focus:outline-none"
          />
          {field.suffix && <span className="text-sm text-slate-500">{field.suffix}</span>}
        </div>
      </div>
      <input
        id={id}
        type="range"
        min={field.min}
        max={field.max}
        step={field.step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-full accent-brand-600"
        style={{
          background: `linear-gradient(to right, var(--color-brand-600) ${pct}%, var(--color-slate-200) ${pct}%)`,
        }}
      />
      {field.help && <p className="mt-1.5 text-xs text-slate-500">{field.help}</p>}
    </div>
  );
}

function AnimatedNumber({ value, format }: { value: number; format: (n: number) => string }) {
  const mv = useMotionValue(value);
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    const controls = animate(mv, value, { duration: 0.6, ease: [0.2, 0.7, 0.2, 1], onUpdate: setDisplay });
    return () => controls.stop();
  }, [mv, value]);
  return <>{format(display)}</>;
}
