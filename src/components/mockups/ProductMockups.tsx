"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, type Variants } from "motion/react";
import { Bell, CalendarCheck, Check, CheckCheck, Database, PhoneForwarded, PhoneIncoming, Send, Sparkles, Star } from "lucide-react";
import type { MockupKey } from "@/data/solutions";
import { AppWindow, Avatar, CarArt, Pill, Waveform } from "./primitives";
import { cn } from "@/lib/utils";

const ease = [0.2, 0.7, 0.2, 1] as const;

const item: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease } },
};

/** Plays its children in sequence once the mockup is on screen, like the real product doing its job. */
function Seq({ children, step = 0.5, delay = 0.25, className }: { children: ReactNode; step?: number; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={{ show: { transition: { staggerChildren: step, delayChildren: delay } } }}
    >
      {children}
    </motion.div>
  );
}

export function Mockup({ kind, className }: { kind: MockupKey; className?: string }) {
  switch (kind) {
    case "voice":
      return <VoiceMock className={className} />;
    case "chat":
      return <ChatMock className={className} />;
    case "crm":
      return <CrmMock className={className} />;
    case "ads":
      return <AdsMock className={className} />;
    case "service":
      return <ServiceMock className={className} />;
    case "reviews":
      return <ReviewsMock className={className} />;
  }
}

/* ── Voice ──────────────────────────────────────────────────── */

export function VoiceMock({ className }: { className?: string }) {
  const lines = [
    { ai: false, t: "Do you have any F-150s with the 3.5 EcoBoost under 40k miles?" },
    { ai: true, t: "Two: a 2023 XLT with 21,300 miles and a 2022 Lariat with 34,800. Want me to text you both?" },
    { ai: false, t: "Yeah. Can I see the XLT tomorrow after work?" },
    { ai: true, t: "Done. Tomorrow at 5:45 PM with Andre. Both listings are in your texts." },
  ];
  return (
    <AppWindow title="Voice agent, live call" dark className={className} bodyClassName="p-5 text-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-brand-500/15 text-brand-400">
            <PhoneIncoming className="h-5 w-5" />
            <span className="absolute inset-0 animate-ping-slow rounded-full bg-brand-400/25" />
          </span>
          <div>
            <p className="text-sm font-semibold tabular-nums">(214) 555-0148</p>
            <p className="text-xs text-slate-400">Sales line, 8:52 PM</p>
          </div>
        </div>
        <Pill className="bg-white/10 text-slate-200">Recording disclosed</Pill>
      </div>
      <Waveform className="mt-4 h-8" bars={40} />
      <Seq className="mt-4 space-y-2.5" step={0.7}>
        {lines.map((l, i) => (
          <motion.div key={i} variants={item} className={cn("flex", l.ai ? "justify-end" : "justify-start")}>
            <p
              className={cn(
                "max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug",
                l.ai ? "rounded-br-md bg-brand-500 text-navy-950" : "rounded-bl-md bg-white/10 text-slate-100",
              )}
            >
              {l.t}
            </p>
          </motion.div>
        ))}
        <motion.div variants={item} className="grid gap-2 pt-2 sm:grid-cols-3">
          <MiniStatus icon={<CalendarCheck className="h-4 w-4" />} label="Test drive booked" tone="text-brand-300" />
          <MiniStatus icon={<Database className="h-4 w-4" />} label="Summary in CRM" tone="text-sky-200" />
          <MiniStatus icon={<PhoneForwarded className="h-4 w-4" />} label="Transfer ready" tone="text-amber-200" />
        </motion.div>
      </Seq>
    </AppWindow>
  );
}

function MiniStatus({ icon, label, tone }: { icon: ReactNode; label: string; tone: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10">
      <span className={tone}>{icon}</span>
      <span className="text-xs font-medium text-slate-200">{label}</span>
    </div>
  );
}

/* ── Chat ───────────────────────────────────────────────────── */

export function ChatMock({ className }: { className?: string }) {
  return (
    <AppWindow title="samplemotors.com / used / 2024-toyota-tacoma" className={className}>
      <div className="grid gap-4 p-5 sm:grid-cols-2">
        <div>
          <div className="flex aspect-[16/10] items-center justify-center rounded-xl bg-paper">
            <CarArt className="w-4/5" color="#475569" />
          </div>
          <p className="mt-3 font-display text-base font-bold text-navy-900">2024 Toyota Tacoma TRD Off-Road</p>
          <p className="text-sm text-slate-500">18,420 miles, stock T2291</p>
          <p className="mt-1 font-display text-xl font-bold text-navy-900">$41,995</p>
          <div className="mt-3 h-2 w-3/4 rounded bg-paper" />
          <div className="mt-2 h-2 w-1/2 rounded bg-paper" />
        </div>
        <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-navy-900/10">
          <div className="flex items-center gap-2.5 bg-navy-900 px-4 py-3 text-white">
            <Avatar initials="AI" className="bg-brand-500 text-navy-950" />
            <div>
              <p className="text-sm font-semibold">Ava at Sample Motors</p>
              <p className="text-[11px] text-slate-400">Replies right away</p>
            </div>
          </div>
          <Seq className="flex-1 space-y-2 bg-paper p-3 text-[12.5px] leading-snug" step={0.8}>
            <motion.p variants={item} className="w-fit max-w-[90%] rounded-2xl rounded-bl-md bg-white px-3 py-2 text-slate-700 ring-1 ring-navy-900/10">
              This Tacoma is on the lot today. Want to set up a test drive or value your trade?
            </motion.p>
            <motion.p variants={item} className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-md bg-navy-900 px-3 py-2 text-white">
              What would my 2019 Civic with 62k be worth?
            </motion.p>
            <motion.p variants={item} className="w-fit max-w-[90%] rounded-2xl rounded-bl-md bg-white px-3 py-2 text-slate-700 ring-1 ring-navy-900/10">
              Similar Civics trade around $14.5k–$16k. A manager confirms the number in a quick appraisal. Add that to a
              test drive tomorrow?
            </motion.p>
            <motion.div variants={item} className="flex flex-wrap gap-1.5 pt-1">
              {["Tomorrow 1:00 PM", "Tomorrow 4:15 PM", "Talk to a person"].map((c) => (
                <span key={c} className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-brand-800 ring-1 ring-brand-200">
                  {c}
                </span>
              ))}
            </motion.div>
          </Seq>
        </div>
      </div>
    </AppWindow>
  );
}

/* ── CRM ────────────────────────────────────────────────────── */

type CrmCard = { n: string; v: string; s: string; t: string };
const crmStages = ["New", "Contacted", "Appointment", "Sold"] as const;
const crmStart: Record<(typeof crmStages)[number], CrmCard[]> = {
  New: [
    { n: "Maria G.", v: "2025 CR-V EX-L", s: "Website chat", t: "2m" },
    { n: "Kevin O.", v: "Trade appraisal", s: "Facebook", t: "11m" },
  ],
  Contacted: [{ n: "Tyler B.", v: "2024 Silverado LT", s: "AI voice", t: "1h" }],
  Appointment: [
    { n: "Luis R.", v: "2026 Camry XSE", s: "AI voice", t: "Sat 11:00" },
    { n: "Emma W.", v: "2022 Wrangler", s: "Autotrader", t: "Sat 2:30" },
  ],
  Sold: [{ n: "Nate H.", v: "2025 Tacoma SR5", s: "Website chat", t: "Today" }],
};
const stageDot: Record<(typeof crmStages)[number], string> = {
  New: "bg-slate-400",
  Contacted: "bg-sky-500",
  Appointment: "bg-amber-500",
  Sold: "bg-brand-500",
};

export function CrmMock({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [moved, setMoved] = useState(false);

  // Luis shows up and buys: his card travels from Appointment to Sold, then the board resets.
  useEffect(() => {
    if (!inView) return;
    const id = setInterval(() => setMoved((m) => !m), 2600);
    return () => clearInterval(id);
  }, [inView]);

  const columns = crmStages.map((stage) => {
    let cards = crmStart[stage];
    if (moved && stage === "Appointment") cards = cards.filter((c) => c.n !== "Luis R.");
    if (moved && stage === "Sold") cards = [{ ...crmStart.Appointment[0], t: "Just now" }, ...cards];
    return { stage, cards };
  });

  return (
    <AppWindow title="CRM, sales pipeline" className={className} bodyClassName="p-4 sm:p-5">
      <div ref={ref} className="mb-4 flex flex-wrap items-center gap-2">
        <span className="font-display text-sm font-bold text-navy-900">This week</span>
        <Pill className="bg-paper text-slate-600">All sources</Pill>
        <span className="ml-auto flex -space-x-1.5">
          {["bg-navy-700", "bg-brand-600", "bg-amber-500"].map((c, i) => (
            <Avatar key={i} initials={["MJ", "AR", "KB"][i]} className={cn("h-6 w-6 text-[9px] ring-2 ring-white", c)} />
          ))}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {columns.map((col) => (
          <div key={col.stage} className="rounded-xl bg-paper p-2.5">
            <div className="mb-2 flex items-center gap-1.5 px-1">
              <span className={cn("h-2 w-2 rounded-full", stageDot[col.stage])} />
              <span className="text-[11px] font-semibold text-navy-800">{col.stage}</span>
              <motion.span key={col.cards.length} initial={{ scale: 1.4 }} animate={{ scale: 1 }} className="ml-auto text-[11px] text-slate-400">
                {col.cards.length}
              </motion.span>
            </div>
            <div className="space-y-2">
              {col.cards.map((c) => (
                <motion.div
                  key={c.n}
                  layoutId={`crm-${c.n}`}
                  transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  className={cn(
                    "rounded-lg bg-white p-2.5 shadow-sm ring-1",
                    c.t === "Just now" ? "ring-brand-400" : "ring-navy-900/10",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[12px] font-semibold text-navy-900">{c.n}</p>
                    <span className="text-[10px] text-slate-400">{c.t}</span>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-500">{c.v}</p>
                  <span className="mt-1.5 inline-block rounded bg-navy-900/5 px-1.5 py-0.5 text-[10px] font-medium text-navy-700">
                    {c.s}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-[12px] text-amber-900 ring-1 ring-amber-200">
        <Bell className="h-3.5 w-3.5" /> Kevin O. has waited 11 minutes, so he was reassigned to the next rep.
      </div>
    </AppWindow>
  );
}

/* ── Ads ────────────────────────────────────────────────────── */

const campaigns = [
  { name: "Aged inventory, 60+ days", appts: 31 },
  { name: "Trade-in value offer", appts: 24 },
  { name: "Truck month, F-150", appts: 18 },
  { name: "Past-customer equity", appts: 12 },
];

export function AdsMock({ className }: { className?: string }) {
  const max = Math.max(...campaigns.map((c) => c.appts));
  return (
    <AppWindow title="Campaigns, last 30 days" className={className} bodyClassName="grid gap-4 p-5 sm:grid-cols-5">
      <div className="overflow-hidden rounded-xl ring-1 ring-navy-900/10 sm:col-span-2">
        <div className="flex items-center gap-2 p-3">
          <Avatar initials="SM" className="bg-navy-900" />
          <div>
            <p className="text-[12px] font-semibold text-navy-900">Sample Motors</p>
            <p className="text-[10px] text-slate-400">Sponsored</p>
          </div>
        </div>
        <p className="px-3 pb-2 text-[12px] text-slate-700">
          Just arrived: 2023 F-150 XLT, one owner, 21k miles. Book a test drive in 60 seconds.
        </p>
        <div className="flex aspect-[4/3] items-center justify-center bg-paper">
          <CarArt className="w-5/6" color="#13284a" />
        </div>
        <div className="flex items-center justify-between bg-paper/70 p-3">
          <div>
            <p className="text-[10px] text-slate-500">samplemotors.com</p>
            <p className="text-[12px] font-semibold text-navy-900">$38,990</p>
          </div>
          <span className="rounded-md bg-navy-900 px-2.5 py-1 text-[11px] font-semibold text-white">Book now</span>
        </div>
      </div>
      <div className="sm:col-span-3">
        <p className="font-display text-sm font-bold text-navy-900">Appointments by campaign</p>
        <p className="text-[11px] text-slate-500">Every lead answered by AI within seconds</p>
        <ul className="mt-4 space-y-3.5" aria-label="Appointments by campaign, sample data">
          {campaigns.map((c, i) => (
            <li key={c.name} className="group" title={`${c.name}: ${c.appts} appointments`}>
              <div className="flex items-baseline justify-between text-[12px]">
                <span className="text-slate-600">{c.name}</span>
                <span className="font-semibold text-navy-900 tabular-nums">{c.appts}</span>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-paper">
                <motion.div
                  className="h-2 rounded-full bg-brand-500 group-hover:bg-brand-600"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(c.appts / max) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.2 + i * 0.12, ease }}
                />
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-5 grid grid-cols-3 gap-2 text-center">
          {[
            ["Leads", "412"],
            ["Appointments", "85"],
            ["Sold", "23"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg bg-paper py-2">
              <p className="font-display text-lg font-bold text-navy-900">{v}</p>
              <p className="text-[10px] text-slate-500">{k}</p>
            </div>
          ))}
        </div>
      </div>
    </AppWindow>
  );
}

/* ── Service ────────────────────────────────────────────────── */

const serviceSlots = [
  { time: "7:30", name: "R. Patel", job: "Oil change + rotation", src: "AI voice" },
  { time: "8:00", name: "M. Chen", job: "60k service", src: "Text" },
  { time: "9:15", name: "J. Alvarez", job: "Brakes, declined last visit", src: "Follow-up" },
  { time: "10:30", name: "K. Moore", job: "Recall + inspection", src: "AI voice" },
];

export function ServiceMock({ className }: { className?: string }) {
  return (
    <AppWindow title="Service drive, Tuesday" className={className} bodyClassName="grid gap-4 p-5 sm:grid-cols-5">
      <div className="sm:col-span-3">
        <div className="mb-3 flex items-center justify-between">
          <p className="font-display text-sm font-bold text-navy-900">Tuesday schedule</p>
          <Pill className="bg-brand-50 text-brand-800">
            <Check className="h-3 w-3" /> 4 booked by AI
          </Pill>
        </div>
        <Seq className="space-y-2" step={0.35}>
          {serviceSlots.map((s) => (
            <motion.div key={s.time} variants={item} className="flex items-stretch gap-3">
              <span className="w-10 pt-2 text-right text-[11px] font-medium text-slate-400 tabular-nums">{s.time}</span>
              <div className="flex-1 rounded-lg border-l-[3px] border-brand-500 bg-paper px-3 py-2">
                <div className="flex items-center justify-between">
                  <p className="text-[12px] font-semibold text-navy-900">{s.name}</p>
                  <span className="text-[10px] font-medium text-slate-500">{s.src}</span>
                </div>
                <p className="text-[11px] text-slate-600">{s.job}</p>
              </div>
            </motion.div>
          ))}
        </Seq>
      </div>
      <Seq className="flex flex-col gap-2 rounded-2xl bg-navy-900 p-3 sm:col-span-2" step={0.9} delay={0.8}>
        <p className="text-center text-[10px] text-slate-400">Text message, Monday 6:02 PM</p>
        <motion.p variants={item} className="w-fit max-w-[95%] rounded-2xl rounded-bl-md bg-white/10 px-3 py-2 text-[12px] leading-snug text-slate-100">
          Hi Rahul, your Camry is booked tomorrow at 7:30 AM for an oil change and rotation. Reply C to confirm or R to
          reschedule.
        </motion.p>
        <motion.p variants={item} className="ml-auto w-fit rounded-2xl rounded-br-md bg-brand-500 px-3 py-2 text-[12px] font-semibold text-navy-950">
          C
        </motion.p>
        <motion.p variants={item} className="w-fit max-w-[95%] rounded-2xl rounded-bl-md bg-white/10 px-3 py-2 text-[12px] leading-snug text-slate-100">
          Confirmed. See you at 7:30!
        </motion.p>
        <motion.p variants={item} className="mt-auto flex items-center justify-end gap-1 text-[10px] text-slate-400">
          <CheckCheck className="h-3 w-3" /> Delivered
        </motion.p>
      </Seq>
    </AppWindow>
  );
}

/* ── Reviews ────────────────────────────────────────────────── */

const reply = "Thanks so much, Taylor! Glad the truck was ready when you arrived. Enjoy it!";

export function ReviewsMock({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (!inView || chars >= reply.length) return;
    const t = setTimeout(() => setChars((c) => Math.min(reply.length, c + 2)), chars === 0 ? 700 : 30);
    return () => clearTimeout(t);
  }, [inView, chars]);

  return (
    <AppWindow title="Reputation, Sample Motors" className={className} bodyClassName="grid gap-4 p-5 sm:grid-cols-5">
      <div className="rounded-xl bg-paper p-4 sm:col-span-2">
        <p className="text-[12px] font-semibold text-slate-600">Review requests</p>
        <Seq className="mt-3 space-y-2" step={0.3}>
          {[
            ["After every sale", "On"],
            ["After every repair order", "On"],
            ["Low-rating alert", "Manager"],
          ].map(([k, v]) => (
            <motion.div key={k} variants={item} className="flex items-center justify-between rounded-lg bg-white px-3 py-2 ring-1 ring-navy-900/[0.07]">
              <span className="text-[12px] font-medium text-navy-800">{k}</span>
              <span className="text-[11px] font-semibold text-brand-700">{v}</span>
            </motion.div>
          ))}
        </Seq>
        <div className="mt-4 flex items-start gap-2 rounded-lg bg-white px-3 py-2 ring-1 ring-navy-900/[0.07]">
          <Send className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-600" />
          <span className="text-[11px] text-slate-600">Every customer is invited, not only the happy ones.</span>
        </div>
      </div>
      <div ref={ref} className="space-y-3 sm:col-span-3">
        <div className="rounded-xl p-3.5 ring-1 ring-navy-900/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar initials="TL" className="bg-slate-500" />
              <div>
                <p className="text-[12px] font-semibold text-navy-900">Taylor L.</p>
                <Stars n={5} />
              </div>
            </div>
            <span className="text-[10px] text-slate-400">Google, 2h ago</span>
          </div>
          <p className="mt-2 text-[12px] leading-snug text-slate-600">
            Booked my test drive at 10pm through the chat and the truck was pulled up and ready when I got there.
          </p>
          <div className="mt-3 rounded-lg bg-brand-50 p-2.5 ring-1 ring-brand-100">
            <p className="flex items-center gap-1 text-[11px] font-semibold text-brand-800">
              <Sparkles className="h-3 w-3" /> Drafted reply
            </p>
            <p className="mt-1 min-h-[34px] text-[12px] leading-snug text-navy-800">
              {reply.slice(0, chars)}
              {chars < reply.length && <span className="animate-blink">▍</span>}
            </p>
            <div className="mt-2 flex gap-2">
              <motion.span
                animate={chars >= reply.length ? { scale: [1, 1.06, 1] } : {}}
                transition={{ duration: 0.4 }}
                className="rounded-md bg-navy-900 px-2.5 py-1 text-[11px] font-semibold text-white"
              >
                Approve and post
              </motion.span>
              <span className="rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 ring-1 ring-navy-900/10">
                Edit
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-rose-50 px-3 py-2.5 text-[12px] text-rose-900 ring-1 ring-rose-200">
          <Bell className="h-3.5 w-3.5" /> New 2-star review. Service manager alerted at 9:14 AM.
        </div>
      </div>
    </AppWindow>
  );
}

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={cn("h-3 w-3", i < n ? "fill-signal-400 text-signal-400" : "text-slate-300")} />
      ))}
    </span>
  );
}
