import {
  ArrowRight,
  Bell,
  CalendarCheck,
  Check,
  CheckCheck,
  Database,
  Filter,
  PhoneForwarded,
  PhoneIncoming,
  Send,
  Sparkles,
  Star,
} from "lucide-react";
import type { ReactNode } from "react";
import type { MockupKey } from "@/data/solutions";
import { AppWindow, Avatar, CarArt, Pill, Waveform } from "./primitives";
import { cn } from "@/lib/utils";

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
    { ai: false, t: "Hey, do you have any F-150s with the 3.5 EcoBoost under 40k miles?" },
    { ai: true, t: "We have two: a 2023 XLT with 21,300 miles and a 2022 Lariat with 34,800. Want me to text you both?" },
    { ai: false, t: "Yeah, and can I come see the XLT tomorrow after work?" },
    { ai: true, t: "Done. Tomorrow at 5:45 PM with Andre. I've texted you the details and both listings." },
  ];
  return (
    <AppWindow title="Voice agent · live call" dark className={className} bodyClassName="p-5 text-white">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
            <PhoneIncoming className="h-5 w-5" />
            <span className="absolute inset-0 animate-ping-slow rounded-full bg-emerald-400/25" />
          </span>
          <div>
            <p className="text-sm font-semibold">(214) 555-0148</p>
            <p className="text-xs text-slate-400">Sales line · 8:52 PM · 01:47</p>
          </div>
        </div>
        <Pill className="bg-white/10 text-slate-200">Recording · disclosed</Pill>
      </div>
      <Waveform className="mt-4 h-8" bars={40} />
      <div className="mt-4 space-y-2.5">
        {lines.map((l, i) => (
          <div key={i} className={cn("flex", l.ai ? "justify-end" : "justify-start")}>
            <p
              className={cn(
                "max-w-[85%] rounded-2xl px-3.5 py-2 text-[13px] leading-snug",
                l.ai ? "rounded-br-sm bg-brand-600" : "rounded-bl-sm bg-white/10 text-slate-100",
              )}
            >
              {l.t}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-5 grid gap-2 sm:grid-cols-3">
        <MiniStatus icon={<CalendarCheck className="h-4 w-4" />} label="Test drive booked" tone="text-emerald-300" />
        <MiniStatus icon={<Database className="h-4 w-4" />} label="Summary in CRM" tone="text-brand-200" />
        <MiniStatus icon={<PhoneForwarded className="h-4 w-4" />} label="Transfer ready" tone="text-amber-200" />
      </div>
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
    <AppWindow title="samplemotors.com / used / 2024-toyota-tacoma" className={className} bodyClassName="relative">
      <div className="grid gap-4 p-5 sm:grid-cols-2">
        <div>
          <div className="flex aspect-[16/10] items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 to-slate-200">
            <CarArt className="w-4/5" color="#64748b" />
          </div>
          <p className="mt-3 font-display text-base font-bold text-slate-900">2024 Toyota Tacoma TRD Off-Road</p>
          <p className="text-sm text-slate-500">18,420 mi · Stock #T2291</p>
          <p className="mt-1 font-display text-xl font-bold text-slate-900">$41,995</p>
          <div className="mt-3 h-2 w-3/4 rounded bg-slate-100" />
          <div className="mt-2 h-2 w-1/2 rounded bg-slate-100" />
        </div>
        <div className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-xl ring-1 ring-slate-200">
          <div className="flex items-center gap-2.5 bg-brand-600 px-4 py-3 text-white">
            <Avatar initials="AI" className="bg-white/20" />
            <div>
              <p className="text-sm font-semibold">Ava · Sample Motors</p>
              <p className="text-[11px] text-brand-100">Typically replies instantly</p>
            </div>
          </div>
          <div className="flex-1 space-y-2 bg-slate-50 p-3 text-[12.5px] leading-snug">
            <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-slate-700 ring-1 ring-slate-200">
              Hi! This Tacoma is available today. Want to schedule a test drive or value your trade?
            </p>
            <p className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-brand-600 px-3 py-2 text-white">
              What would my 2019 Civic with 62k be worth?
            </p>
            <p className="w-fit max-w-[90%] rounded-2xl rounded-bl-sm bg-white px-3 py-2 text-slate-700 ring-1 ring-slate-200">
              Similar Civics are trading around $14.5k–$16k. A manager confirms the final number in a quick
              appraisal. Should I add that to a test drive tomorrow?
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["Tomorrow 1:00 PM", "Tomorrow 4:15 PM", "Talk to a person"].map((c) => (
                <span key={c} className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-brand-700 ring-1 ring-brand-200">
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppWindow>
  );
}

/* ── CRM ────────────────────────────────────────────────────── */

const crmColumns = [
  {
    stage: "New",
    tone: "bg-slate-400",
    cards: [
      { n: "Maria G.", v: "2025 CR-V EX-L", s: "Website chat", t: "2m" },
      { n: "Kevin O.", v: "Trade-in appraisal", s: "Facebook", t: "11m" },
    ],
  },
  {
    stage: "Contacted",
    tone: "bg-brand-500",
    cards: [
      { n: "Tyler B.", v: "2024 Silverado LT", s: "AI voice", t: "1h" },
      { n: "Priya S.", v: "2023 Model Y LR", s: "SMS", t: "3h" },
    ],
  },
  {
    stage: "Appointment",
    tone: "bg-violet-500",
    cards: [
      { n: "Luis R.", v: "2026 Camry XSE", s: "AI voice", t: "Sat 11:00" },
      { n: "Emma W.", v: "2022 Wrangler", s: "Autotrader", t: "Sat 2:30" },
    ],
  },
  {
    stage: "Sold",
    tone: "bg-emerald-500",
    cards: [{ n: "Nate H.", v: "2025 Tacoma SR5", s: "Website chat", t: "Today" }],
  },
];

export function CrmMock({ className }: { className?: string }) {
  return (
    <AppWindow title="CRM · Sales pipeline" className={className} bodyClassName="p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="font-display text-sm font-bold text-slate-900">Sales pipeline</span>
        <Pill className="bg-slate-100 text-slate-600">
          <Filter className="h-3 w-3" /> All sources
        </Pill>
        <Pill className="bg-slate-100 text-slate-600">This week</Pill>
        <span className="ml-auto flex -space-x-1.5">
          {["bg-brand-500", "bg-violet-500", "bg-amber-500"].map((c, i) => (
            <Avatar key={i} initials={["MJ", "AR", "KB"][i]} className={cn("h-6 w-6 text-[9px] ring-2 ring-white", c)} />
          ))}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {crmColumns.map((col) => (
          <div key={col.stage} className="rounded-xl bg-slate-50 p-2.5 ring-1 ring-slate-200/70">
            <div className="mb-2 flex items-center gap-1.5 px-1">
              <span className={cn("h-2 w-2 rounded-full", col.tone)} />
              <span className="text-[11px] font-semibold text-slate-700">{col.stage}</span>
              <span className="ml-auto text-[11px] text-slate-400">{col.cards.length}</span>
            </div>
            <div className="space-y-2">
              {col.cards.map((c) => (
                <div key={c.n} className="rounded-lg bg-white p-2.5 shadow-sm ring-1 ring-slate-200/70">
                  <div className="flex items-center justify-between">
                    <p className="text-[12px] font-semibold text-slate-800">{c.n}</p>
                    <span className="text-[10px] text-slate-400">{c.t}</span>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-slate-500">{c.v}</p>
                  <span className="mt-1.5 inline-block rounded bg-brand-50 px-1.5 py-0.5 text-[10px] font-medium text-brand-700">
                    {c.s}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-[12px] text-amber-800 ring-1 ring-amber-100">
        <Bell className="h-3.5 w-3.5" /> Kevin O. has waited 11 min. Auto-reassigned to the next available rep.
      </div>
    </AppWindow>
  );
}

/* ── Ads ────────────────────────────────────────────────────── */

const campaigns = [
  { name: "Aged inventory · 60+ days", appts: 31 },
  { name: "Trade-in value offer", appts: 24 },
  { name: "Truck month · F-150", appts: 18 },
  { name: "Past-customer equity", appts: 12 },
];

export function AdsMock({ className }: { className?: string }) {
  const max = Math.max(...campaigns.map((c) => c.appts));
  return (
    <AppWindow title="Campaigns · last 30 days" className={className} bodyClassName="grid gap-4 p-5 sm:grid-cols-5">
      <div className="overflow-hidden rounded-xl ring-1 ring-slate-200 sm:col-span-2">
        <div className="flex items-center gap-2 p-3">
          <Avatar initials="SM" className="bg-brand-600" />
          <div>
            <p className="text-[12px] font-semibold text-slate-800">Sample Motors</p>
            <p className="text-[10px] text-slate-400">Sponsored</p>
          </div>
        </div>
        <p className="px-3 pb-2 text-[12px] text-slate-700">
          Just arrived: 2023 F-150 XLT, one owner, 21k miles. Book a test drive in 60 seconds.
        </p>
        <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-brand-50 to-slate-100">
          <CarArt className="w-5/6" color="#1c38db" />
        </div>
        <div className="flex items-center justify-between bg-slate-50 p-3">
          <div>
            <p className="text-[10px] text-slate-500 uppercase">samplemotors.com</p>
            <p className="text-[12px] font-semibold text-slate-800">$38,990 · See details</p>
          </div>
          <span className="rounded-md bg-slate-200 px-2.5 py-1 text-[11px] font-semibold text-slate-700">Book now</span>
        </div>
      </div>
      <div className="sm:col-span-3">
        <p className="font-display text-sm font-bold text-slate-900">Appointments by campaign</p>
        <p className="text-[11px] text-slate-500">Every lead answered by AI in seconds</p>
        <ul className="mt-4 space-y-3.5" aria-label="Appointments by campaign, demo data">
          {campaigns.map((c) => (
            <li key={c.name} className="group" title={`${c.name}: ${c.appts} appointments`}>
              <div className="flex items-baseline justify-between text-[12px]">
                <span className="text-slate-600">{c.name}</span>
                <span className="font-semibold text-slate-900 tabular-nums">{c.appts}</span>
              </div>
              <div className="mt-1.5 h-2 rounded-full bg-slate-100">
                <div
                  className="h-2 rounded-full bg-brand-500 transition-colors group-hover:bg-brand-600"
                  style={{ width: `${(c.appts / max) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-5 grid grid-cols-3 gap-2 text-center">
          {[
            ["Leads", "412"],
            ["Appts", "85"],
            ["Sold", "23"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg bg-slate-50 py-2 ring-1 ring-slate-200/70">
              <p className="font-display text-lg font-bold text-slate-900">{v}</p>
              <p className="text-[10px] text-slate-500 uppercase">{k}</p>
            </div>
          ))}
        </div>
      </div>
    </AppWindow>
  );
}

/* ── Service ────────────────────────────────────────────────── */

const serviceSlots = [
  { time: "7:30", name: "R. Patel", job: "Oil change + rotation", src: "AI voice", tone: "bg-brand-50 ring-brand-200 text-brand-800" },
  { time: "8:00", name: "M. Chen", job: "60k service", src: "SMS", tone: "bg-violet-50 ring-violet-200 text-violet-800" },
  { time: "9:15", name: "J. Alvarez", job: "Declined brakes · follow-up", src: "Campaign", tone: "bg-amber-50 ring-amber-200 text-amber-800" },
  { time: "10:30", name: "K. Moore", job: "Recall + inspection", src: "AI voice", tone: "bg-emerald-50 ring-emerald-200 text-emerald-800" },
];

export function ServiceMock({ className }: { className?: string }) {
  return (
    <AppWindow title="Service drive · Tuesday" className={className} bodyClassName="grid gap-4 p-5 sm:grid-cols-5">
      <div className="sm:col-span-3">
        <div className="mb-3 flex items-center justify-between">
          <p className="font-display text-sm font-bold text-slate-900">Tuesday schedule</p>
          <Pill className="bg-emerald-50 text-emerald-700">
            <Check className="h-3 w-3" /> 4 booked by AI
          </Pill>
        </div>
        <div className="space-y-2">
          {serviceSlots.map((s) => (
            <div key={s.time} className="flex items-stretch gap-3">
              <span className="w-10 pt-2 text-right text-[11px] font-medium text-slate-400 tabular-nums">{s.time}</span>
              <div className={cn("flex-1 rounded-lg px-3 py-2 ring-1", s.tone)}>
                <div className="flex items-center justify-between">
                  <p className="text-[12px] font-semibold">{s.name}</p>
                  <span className="text-[10px] font-medium opacity-80">{s.src}</span>
                </div>
                <p className="text-[11px] opacity-80">{s.job}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2 rounded-2xl bg-slate-900 p-3 sm:col-span-2">
        <p className="text-center text-[10px] text-slate-400">Text message · Today 6:02 PM</p>
        <p className="w-fit max-w-[95%] rounded-2xl rounded-bl-sm bg-white/10 px-3 py-2 text-[12px] leading-snug text-slate-100">
          Hi Rahul, reminder: your Camry is booked for tomorrow at 7:30 AM for an oil change + rotation.
          Reply C to confirm or R to reschedule.
        </p>
        <p className="ml-auto w-fit rounded-2xl rounded-br-sm bg-emerald-500 px-3 py-2 text-[12px] font-medium text-white">C</p>
        <p className="w-fit max-w-[95%] rounded-2xl rounded-bl-sm bg-white/10 px-3 py-2 text-[12px] leading-snug text-slate-100">
          Confirmed! See you at 7:30. Loaner requests: just reply here.
        </p>
        <p className="mt-auto flex items-center justify-end gap-1 text-[10px] text-slate-400">
          <CheckCheck className="h-3 w-3" /> Delivered
        </p>
      </div>
    </AppWindow>
  );
}

/* ── Reviews ────────────────────────────────────────────────── */

export function ReviewsMock({ className }: { className?: string }) {
  return (
    <AppWindow title="Reputation · Sample Motors" className={className} bodyClassName="grid gap-4 p-5 sm:grid-cols-5">
      <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200/70 sm:col-span-2">
        <p className="text-[11px] font-semibold text-slate-500 uppercase">Review requests</p>
        <div className="mt-3 space-y-2">
          {[
            ["Sent after sale", "Every sold deal"],
            ["Sent after service", "Every closed RO"],
            ["Low rating alert", "Manager notified"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between rounded-lg bg-white px-3 py-2 ring-1 ring-slate-200/70">
              <span className="text-[12px] font-medium text-slate-700">{k}</span>
              <span className="text-[11px] text-slate-500">{v}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-white px-3 py-2 ring-1 ring-slate-200/70">
          <Send className="h-3.5 w-3.5 text-brand-600" />
          <span className="text-[11px] text-slate-600">Every customer is invited, never only the happy ones.</span>
        </div>
      </div>
      <div className="space-y-3 sm:col-span-3">
        <div className="rounded-xl p-3.5 ring-1 ring-slate-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Avatar initials="TL" className="bg-slate-500" />
              <div>
                <p className="text-[12px] font-semibold text-slate-800">Taylor L.</p>
                <Stars n={5} />
              </div>
            </div>
            <span className="text-[10px] text-slate-400">Google · 2h ago</span>
          </div>
          <p className="mt-2 text-[12px] leading-snug text-slate-600">
            Booked my test drive at 10pm through the chat and the car was pulled up and ready when I arrived.
          </p>
          <div className="mt-3 rounded-lg bg-brand-50 p-2.5 ring-1 ring-brand-100">
            <p className="flex items-center gap-1 text-[10px] font-semibold text-brand-700 uppercase">
              <Sparkles className="h-3 w-3" /> AI-drafted reply
            </p>
            <p className="mt-1 text-[12px] leading-snug text-slate-700">
              Thanks so much, Taylor! We&apos;re glad the visit was smooth. Enjoy the new ride!
            </p>
            <div className="mt-2 flex gap-2">
              <span className="rounded-md bg-brand-600 px-2.5 py-1 text-[11px] font-semibold text-white">Approve &amp; post</span>
              <span className="rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200">Edit</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-xl bg-rose-50 px-3 py-2.5 text-[12px] text-rose-800 ring-1 ring-rose-100">
          <Bell className="h-3.5 w-3.5" /> New 2-star review. Service manager alerted at 9:14 AM.
          <ArrowRight className="ml-auto h-3.5 w-3.5" />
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


/* ── Overnight call log (voice spotlight) ───────────────────── */

const overnight = [
  { time: "7:12 PM", line: "Sales", topic: "Is the 2024 Tacoma still available?", outcome: "Test drive booked", tone: "bg-emerald-400/15 text-emerald-300" },
  { time: "7:48 PM", line: "Service", topic: "Grinding noise when braking", outcome: "Service booked", tone: "bg-emerald-400/15 text-emerald-300" },
  { time: "8:31 PM", line: "Sales", topic: "What's my trade worth?", outcome: "Appraisal booked", tone: "bg-emerald-400/15 text-emerald-300" },
  { time: "9:05 PM", line: "Parts", topic: "Wiper blades for a 2020 CR-V", outcome: "Texted to parts", tone: "bg-brand-400/15 text-brand-200" },
  { time: "10:22 PM", line: "Sales", topic: "Can I get approved with fair credit?", outcome: "Finance callback set", tone: "bg-amber-400/15 text-amber-200" },
  { time: "6:55 AM", line: "Service", topic: "Is my car ready yet?", outcome: "Status texted", tone: "bg-brand-400/15 text-brand-200" },
];

export function OvernightCallsMock({ className }: { className?: string }) {
  return (
    <AppWindow title="Voice agent · call log" dark className={className} bodyClassName="p-5 text-white">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">While the store was closed</p>
          <p className="mt-1 font-display text-lg font-bold">Last night · 7 PM to 8 AM</p>
        </div>
        <Pill className="bg-emerald-400/15 text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Answering
        </Pill>
      </div>
      <ul className="mt-4 divide-y divide-white/5 rounded-xl bg-white/[0.03] ring-1 ring-white/10">
        {overnight.map((c) => (
          <li key={c.time} className="flex items-center gap-3 px-3.5 py-3">
            <span className="w-14 shrink-0 text-[11px] font-medium text-slate-400 tabular-nums">{c.time}</span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] text-slate-100">{c.topic}</span>
              <span className="text-[11px] text-slate-500">{c.line} line</span>
            </span>
            <Pill className={cn("shrink-0", c.tone)}>{c.outcome}</Pill>
          </li>
        ))}
      </ul>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        {[
          ["Calls answered", "14"],
          ["Appointments", "6"],
          ["Voicemails", "0"],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-white/5 py-2.5 ring-1 ring-white/10">
            <p className="font-display text-xl font-bold">{v}</p>
            <p className="text-[10px] tracking-wide text-slate-400 uppercase">{k}</p>
          </div>
        ))}
      </div>
    </AppWindow>
  );
}
