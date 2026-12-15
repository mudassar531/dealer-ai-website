"use client";

import { useEffect, useRef, useState } from "react";
import { MotionConfig, animate, motion, useInView, useReducedMotion } from "motion/react";
import { AlertTriangle, Check, Clock3, Star, Wrench } from "lucide-react";
import { AppWindow } from "@/components/mockups/primitives";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { Icon, type IconName } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const ease = [0.2, 0.7, 0.2, 1] as const;

/* ── Sample data (illustrative only; the window is labelled "Sample data") ───────── */

type Rooftop = {
  name: string;
  kpis: { calls: number; leads: number; booked: number; showRate: number };
  /** Conversations handled by AI per hour of the day, 0–23. */
  hours: number[];
  alerts: { waiting: number; declined: number; reviews: number };
  sources: { name: string; appts: number; sold: number }[];
};

const base = [5, 3, 2, 1, 1, 2, 6, 14, 22, 30, 34, 31, 28, 30, 33, 35, 32, 27, 24, 21, 19, 16, 12, 8];
const shape = (k: number, tilt = 0) => base.map((v, h) => Math.max(1, Math.round(v * k + (h >= 19 || h < 7 ? tilt : 0))));

const rooftops: Rooftop[] = [
  {
    name: "All rooftops",
    kpis: { calls: 2184, leads: 1426, booked: 412, showRate: 71 },
    hours: shape(1, 4),
    alerts: { waiting: 3, declined: 18, reviews: 2 },
    sources: [
      { name: "Phone (AI voice)", appts: 164, sold: 41 },
      { name: "Website chat", appts: 98, sold: 22 },
      { name: "Facebook & Instagram ads", appts: 71, sold: 15 },
      { name: "Third-party sites", appts: 52, sold: 10 },
      { name: "Google ads", appts: 27, sold: 6 },
    ],
  },
  {
    name: "North store",
    kpis: { calls: 912, leads: 588, booked: 176, showRate: 74 },
    hours: shape(0.45, 2),
    alerts: { waiting: 1, declined: 7, reviews: 1 },
    sources: [
      { name: "Phone (AI voice)", appts: 71, sold: 19 },
      { name: "Website chat", appts: 44, sold: 10 },
      { name: "Facebook & Instagram ads", appts: 29, sold: 6 },
      { name: "Third-party sites", appts: 21, sold: 4 },
      { name: "Google ads", appts: 11, sold: 3 },
    ],
  },
  {
    name: "South store",
    kpis: { calls: 803, leads: 517, booked: 149, showRate: 69 },
    hours: shape(0.38, 3),
    alerts: { waiting: 2, declined: 9, reviews: 0 },
    sources: [
      { name: "Phone (AI voice)", appts: 60, sold: 14 },
      { name: "Website chat", appts: 33, sold: 7 },
      { name: "Facebook & Instagram ads", appts: 27, sold: 6 },
      { name: "Third-party sites", appts: 19, sold: 4 },
      { name: "Google ads", appts: 10, sold: 2 },
    ],
  },
  {
    name: "Pre-owned center",
    kpis: { calls: 469, leads: 321, booked: 87, showRate: 68 },
    hours: shape(0.22, 2),
    alerts: { waiting: 0, declined: 2, reviews: 1 },
    sources: [
      { name: "Phone (AI voice)", appts: 33, sold: 8 },
      { name: "Website chat", appts: 21, sold: 5 },
      { name: "Facebook & Instagram ads", appts: 15, sold: 3 },
      { name: "Third-party sites", appts: 12, sold: 2 },
      { name: "Google ads", appts: 6, sold: 1 },
    ],
  },
];

/* ── Pieces ─────────────────────────────────────────────────────── */

function Ticker({ value, suffix = "", start }: { value: number; suffix?: string; start: boolean }) {
  const [n, setN] = useState(value);
  const from = useRef(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!start || reduce) return;
    const controls = animate(from.current, value, {
      duration: 0.9,
      ease,
      onUpdate: (v) => setN(Math.round(v)),
    });
    from.current = value;
    return () => controls.stop();
  }, [value, start, reduce]);

  return (
    <span className="tabular-nums">
      {(start && !reduce ? n : value).toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

const points: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "chart",
    title: "Know what actually sells",
    body: "Source-to-sale reporting shows which campaigns, sites and channels produce appointments, shows and sold units.",
  },
  {
    icon: "bell",
    title: "See what's slipping, early",
    body: "Alerts when a lead waits too long, a review needs a reply or declined work is due for follow-up.",
  },
  {
    icon: "users",
    title: "Every rooftop on one screen",
    body: "Switch between stores or see the whole group, with every call, text and booking already in the CRM.",
  },
];

/**
 * A live-feeling GM dashboard: pick a rooftop and the figures, hourly chart and
 * alerts animate to that store's (sample) numbers.
 */
export function GmDashboard() {
  const [active, setActive] = useState(0);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const r = rooftops[active];
  const maxHour = Math.max(...rooftops[0].hours);
  const maxAppts = Math.max(...r.sources.map((s) => s.appts));

  const pick = (i: number) => {
    setActive(i);
    setDone({});
  };

  const kpis = [
    { label: "Calls answered by AI", value: r.kpis.calls },
    { label: "Leads replied to", value: r.kpis.leads },
    { label: "Appointments booked", value: r.kpis.booked },
    { label: "Show rate", value: r.kpis.showRate, suffix: "%" },
  ];

  const alerts = [
    {
      key: "waiting",
      icon: Clock3,
      count: r.alerts.waiting,
      text: "internet leads waiting over 10 minutes",
      action: "Assign",
      tone: "rose",
    },
    {
      key: "declined",
      icon: Wrench,
      count: r.alerts.declined,
      text: "declined-service customers due for follow-up",
      action: "Start follow-up",
      tone: "amber",
    },
    {
      key: "reviews",
      icon: Star,
      count: r.alerts.reviews,
      text: "low-star reviews need a reply",
      action: "Review drafts",
      tone: "sky",
    },
  ].filter((a) => a.count > 0);

  return (
    <MotionConfig reducedMotion="user">
      <section id="gm-dashboard" className="bg-white py-20 sm:py-28">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="mb-4 text-[13px] font-semibold tracking-[0.18em] text-brand-700 uppercase">For the GM</p>
            <h2 className="text-[2rem] leading-[1.08] font-bold sm:text-[2.6rem]">Your whole store, at a glance</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              While the agents work the phones and the inbox, you get one dashboard that shows what they did, what it produced and
              what needs a manager.
            </p>
            <ul className="mt-8 space-y-5">
              {points.map((p, i) => (
                <motion.li
                  key={p.title}
                  className="flex gap-4"
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: 0.1 * i, ease }}
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-brand-400">
                    <Icon name={p.icon} className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-display text-[17px] font-semibold text-navy-900">{p.title}</span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-slate-600">{p.body}</span>
                  </span>
                </motion.li>
              ))}
            </ul>
            <div className="mt-9">
              <ButtonLink href="/solutions/dealer-crm" variant="dark">
                See the CRM and reporting
              </ButtonLink>
            </div>
          </div>

          <motion.div
            ref={ref}
            className="min-w-0 lg:col-span-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease }}
          >
            <AppWindow title="RooftopIQ · GM dashboard · last 30 days" bodyClassName="bg-paper/60 p-4 sm:p-5">
              {/* Rooftop switcher */}
              <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1" role="tablist" aria-label="Rooftop">
                {rooftops.map((x, i) => (
                  <button
                    key={x.name}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    onClick={() => pick(i)}
                    className={cn(
                      "relative shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors",
                      i === active ? "text-white" : "text-slate-600 hover:bg-navy-900/5 hover:text-navy-900",
                    )}
                  >
                    {i === active && (
                      <motion.span
                        layoutId="rooftop-pill"
                        className="absolute inset-0 rounded-full bg-navy-900"
                        transition={{ duration: 0.3, ease }}
                      />
                    )}
                    <span className="relative">{x.name}</span>
                  </button>
                ))}
              </div>

              {/* KPIs */}
              <div className="mt-4 grid grid-cols-2 gap-2.5 md:grid-cols-4">
                {kpis.map((k) => (
                  <div key={k.label} className="rounded-xl bg-white p-3.5 ring-1 ring-navy-900/[0.07]">
                    <p className="text-[12px] font-medium text-slate-500">{k.label}</p>
                    <p className="mt-1 font-display text-2xl font-bold text-navy-900 sm:text-[1.7rem]">
                      <Ticker value={k.value} suffix={k.suffix} start={inView} />
                    </p>
                  </div>
                ))}
              </div>

              {/* Hourly chart */}
              <div className="mt-2.5 rounded-xl bg-white p-4 ring-1 ring-navy-900/[0.07]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[13px] font-semibold text-navy-900">Conversations handled by AI, by hour</p>
                  <div className="flex items-center gap-3 text-[11.5px] text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-sm bg-brand-500" /> After hours
                    </span>
                    <span className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-sm bg-navy-900/25" /> Open hours
                    </span>
                  </div>
                </div>
                <div className="mt-4 flex h-28 items-end gap-[3px] sm:gap-1" aria-hidden="true">
                  {r.hours.map((v, h) => {
                    const after = h >= 19 || h < 8;
                    return (
                      <motion.span
                        key={h}
                        className={cn("flex-1 origin-bottom rounded-t-[3px]", after ? "bg-brand-500" : "bg-navy-900/20")}
                        initial={{ height: "2%" }}
                        animate={{ height: inView ? `${Math.max(3, (v / maxHour) * 100)}%` : "2%" }}
                        transition={{ duration: 0.7, delay: inView ? h * 0.02 : 0, ease }}
                      />
                    );
                  })}
                </div>
                <div className="mt-1.5 flex justify-between text-[10.5px] text-slate-400" aria-hidden="true">
                  <span>12 AM</span>
                  <span>6 AM</span>
                  <span>12 PM</span>
                  <span>6 PM</span>
                  <span>11 PM</span>
                </div>
              </div>

              {/* Alerts */}
              <div className="mt-2.5 rounded-xl bg-white p-4 ring-1 ring-navy-900/[0.07]">
                <p className="flex items-center gap-1.5 text-[13px] font-semibold text-navy-900">
                  <AlertTriangle className="h-4 w-4 text-amber-500" /> Needs a manager
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {alerts.length === 0 && (
                    <li className="text-[13px] text-slate-500 sm:col-span-3">All clear at this rooftop.</li>
                  )}
                  {alerts.map((a, i) => {
                    const isDone = done[a.key];
                    const A = a.icon;
                    return (
                      <motion.li
                        key={`${active}-${a.key}`}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.08 * i, ease }}
                        className="flex flex-col gap-2 rounded-lg bg-paper p-3"
                      >
                        <span className="flex items-start gap-2.5">
                          <span
                            className={cn(
                              "flex h-7 w-7 shrink-0 items-center justify-center rounded-md",
                              a.tone === "rose" && "bg-rose-100 text-rose-600",
                              a.tone === "amber" && "bg-amber-100 text-amber-700",
                              a.tone === "sky" && "bg-sky-100 text-sky-700",
                            )}
                          >
                            <A className="h-3.5 w-3.5" />
                          </span>
                          <span className="min-w-0 flex-1 text-[12.5px] leading-snug text-slate-700">
                            <b className="text-navy-900">{a.count}</b> {a.text}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setDone((d) => ({ ...d, [a.key]: true }))}
                          aria-disabled={isDone}
                          className={cn(
                            "mt-auto self-start rounded-md px-2.5 py-1 text-[11.5px] font-semibold transition-colors",
                            isDone ? "bg-brand-100 text-brand-800" : "bg-navy-900 text-white hover:bg-navy-800",
                          )}
                        >
                          {isDone ? (
                            <span className="flex items-center gap-1">
                              <Check className="h-3 w-3" strokeWidth={3} /> Done
                            </span>
                          ) : (
                            a.action
                          )}
                        </button>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>

              {/* Lead sources */}
              <div className="mt-2.5 rounded-xl bg-white p-4 ring-1 ring-navy-900/[0.07]">
                <div className="grid grid-cols-[minmax(0,1fr)_auto_auto] gap-x-5 text-[11.5px] font-semibold text-slate-500">
                  <span>Lead source</span>
                  <span className="w-14 text-right">Appts</span>
                  <span className="w-10 text-right">Sold</span>
                </div>
                <ul className="mt-2 space-y-2">
                  {r.sources.map((s, i) => (
                    <li key={s.name} className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-5 text-[13px]">
                      <span className="relative min-w-0">
                        <motion.span
                          className="absolute inset-y-0 left-0 rounded-md bg-brand-100"
                          initial={{ width: 0 }}
                          animate={{ width: inView ? `${(s.appts / maxAppts) * 100}%` : 0 }}
                          transition={{ duration: 0.7, delay: inView ? 0.05 * i : 0, ease }}
                        />
                        <span className="relative block truncate px-2 py-1 font-medium text-navy-900">{s.name}</span>
                      </span>
                      <span className="w-14 text-right font-semibold text-navy-900">
                        <Ticker value={s.appts} start={inView} />
                      </span>
                      <span className="w-10 text-right font-semibold text-brand-700">
                        <Ticker value={s.sold} start={inView} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </AppWindow>
          </motion.div>
        </Container>
      </section>
    </MotionConfig>
  );
}
