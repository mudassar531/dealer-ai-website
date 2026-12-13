"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  CalendarCheck,
  ChartColumn,
  Database,
  Home,
  Inbox,
  KanbanSquare,
  MessageSquareText,
  PhoneCall,
  PhoneIncoming,
  Wrench,
} from "lucide-react";
import { AppWindow, Avatar, Pill, Waveform } from "./primitives";
import { cn } from "@/lib/utils";

const transcript = [
  { who: "caller", text: "Hi, is the silver 2026 RAV4 XLE on your website still available?" },
  { who: "ai", text: "It is! Stock #R4821, Silver Sky, 12 miles. Would you like to see it this weekend?" },
  { who: "caller", text: "Saturday morning would work." },
  { who: "ai", text: "You're booked Saturday at 10:30 AM with Marcus. I just texted you the confirmation." },
] as const;

const notifications = [
  {
    icon: CalendarCheck,
    tone: "bg-emerald-50 text-emerald-600 ring-emerald-100",
    title: "Test drive booked",
    body: "2026 RAV4 XLE · Sat 10:30 AM",
  },
  {
    icon: Database,
    tone: "bg-brand-50 text-brand-600 ring-brand-100",
    title: "Lead synced to CRM",
    body: "Transcript + summary attached",
  },
  {
    icon: MessageSquareText,
    tone: "bg-violet-50 text-violet-600 ring-violet-100",
    title: "Missed call recovered",
    body: "Text reply sent in 4 seconds",
  },
  {
    icon: Wrench,
    tone: "bg-amber-50 text-amber-600 ring-amber-100",
    title: "Service visit booked",
    body: "Oil change + rotation · Tue 8:00 AM",
  },
];

const stats = [
  { label: "Calls answered", value: "142", delta: "today" },
  { label: "Median reply time", value: "9 sec", delta: "chat + SMS" },
  { label: "Appointments set", value: "37", delta: "this week" },
  { label: "Shows", value: "26", delta: "this week" },
];

const pipeline = [
  {
    stage: "New lead",
    cards: [
      { name: "Jordan P.", car: "2025 Tacoma TRD", src: "Website chat" },
      { name: "Alicia R.", car: "2024 Civic Sport", src: "Facebook" },
    ],
  },
  {
    stage: "Appointment set",
    cards: [
      { name: "Chris M.", car: "2026 RAV4 XLE", src: "AI voice", live: true },
      { name: "Dana K.", car: "2023 F-150 XLT", src: "SMS" },
    ],
  },
  {
    stage: "Sold",
    cards: [{ name: "Sam T.", car: "2024 Camry SE", src: "AI voice" }],
  },
];

const STEP_MS = 1900;
const TOTAL_STEPS = transcript.length + 3;

export function HeroDashboard() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    // Respect reduced-motion: show the finished state instead of looping.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = setTimeout(() => setStep(TOTAL_STEPS), 0);
      return () => clearTimeout(t);
    }
    const id = setInterval(() => setStep((s) => (s >= TOTAL_STEPS ? 0 : s + 1)), STEP_MS);
    return () => clearInterval(id);
  }, []);

  const shownLines = Math.min(step, transcript.length);
  const booked = step >= transcript.length;
  const shownNotifications = Math.max(0, Math.min(notifications.length, step - 1));
  const speaking = step > 0 && step <= transcript.length;

  return (
    <AppWindow title="app.dashboard / today" className="text-left" bodyClassName="flex">
      {/* Sidebar */}
      <aside className="hidden w-14 shrink-0 flex-col items-center gap-2 border-r border-slate-100 bg-slate-50/60 py-4 md:flex">
        {[Home, Inbox, PhoneCall, KanbanSquare, CalendarCheck, ChartColumn].map((I, i) => (
          <span
            key={i}
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg",
              i === 0 ? "bg-brand-600 text-white" : "text-slate-400",
            )}
          >
            <I className="h-[18px] w-[18px]" strokeWidth={1.75} />
          </span>
        ))}
      </aside>

      <div className="min-w-0 flex-1 p-3 sm:p-5">
        {/* KPI tiles */}
        <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl bg-white p-3 ring-1 ring-slate-200/80">
              <p className="text-[11px] font-medium text-slate-500">{s.label}</p>
              <p className="mt-1 font-display text-xl font-bold text-slate-900 sm:text-2xl">{s.value}</p>
              <p className="text-[11px] text-slate-400">{s.delta}</p>
            </div>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:mt-4 sm:gap-4 lg:grid-cols-12">
          {/* Live call */}
          <div className="rounded-xl bg-navy-900 p-4 text-white lg:col-span-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                  <PhoneIncoming className="h-4 w-4" />
                  {speaking && (
                    <span className="absolute inset-0 animate-ping-slow rounded-full bg-emerald-400/30" />
                  )}
                </span>
                <div>
                  <p className="text-[13px] font-semibold">AI voice agent</p>
                  <p className="text-[11px] text-slate-400">Sales line · after hours</p>
                </div>
              </div>
              <Pill className={booked ? "bg-emerald-400/15 text-emerald-300" : "bg-brand-400/15 text-brand-200"}>
                {booked ? "Booked" : "Live"}
              </Pill>
            </div>

            <Waveform className="mt-3 h-6" active={speaking} bars={28} />

            <div className="mt-3 flex min-h-[188px] flex-col gap-2">
              <AnimatePresence initial={false}>
                {transcript.slice(0, shownLines).map((l, i) => (
                  <motion.div
                    key={`${i}-${l.who}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className={cn(
                      "max-w-[92%] rounded-xl px-3 py-2 text-[12px] leading-snug",
                      l.who === "ai"
                        ? "self-end rounded-br-sm bg-brand-600 text-white"
                        : "self-start rounded-bl-sm bg-white/10 text-slate-100",
                    )}
                  >
                    {l.text}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          {/* Pipeline */}
          <div className="hidden rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200/70 sm:block lg:col-span-4">
            <div className="mb-2 flex items-center justify-between px-1">
              <p className="text-[12px] font-semibold text-slate-700">Sales pipeline</p>
              <p className="text-[11px] text-slate-400">Auto-updated</p>
            </div>
            <div className="grid grid-cols-3 gap-2 lg:grid-cols-1">
              {pipeline.map((col) => (
                <div key={col.stage}>
                  <p className="mb-1.5 px-1 text-[10px] font-semibold tracking-wide text-slate-400 uppercase">
                    {col.stage}
                  </p>
                  <div className="grid grid-cols-1 gap-1.5 lg:grid-cols-2">
                    {col.cards.map((c) => {
                      const highlight = "live" in c && c.live && booked;
                      return (
                        <div
                          key={c.name}
                          className={cn(
                            "rounded-lg bg-white p-2 ring-1 transition-all duration-500",
                            highlight ? "shadow-md ring-emerald-300" : "ring-slate-200/80",
                          )}
                        >
                          <div className="flex items-center gap-1.5">
                            <Avatar
                              initials={c.name.slice(0, 1) + c.name.split(" ")[1]?.slice(0, 1)}
                              className={cn("h-5 w-5 text-[9px]", highlight ? "bg-emerald-500" : "bg-slate-400")}
                            />
                            <p className="truncate text-[11px] font-semibold text-slate-800">{c.name}</p>
                          </div>
                          <p className="mt-1 truncate text-[10px] text-slate-500">{c.car}</p>
                          <p className="mt-0.5 truncate text-[10px] font-medium text-brand-600">{c.src}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="lg:col-span-3">
            <p className="mb-2 px-1 text-[12px] font-semibold text-slate-700">Activity</p>
            <div className="flex min-h-[220px] flex-col gap-2">
              <AnimatePresence initial={false}>
                {notifications.slice(0, shownNotifications).map((n) => (
                  <motion.div
                    key={n.title}
                    layout
                    initial={{ opacity: 0, x: 16, scale: 0.98 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="flex items-start gap-2.5 rounded-xl bg-white p-2.5 shadow-sm ring-1 ring-slate-200/80"
                  >
                    <span className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ring-1", n.tone)}>
                      <n.icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[12px] font-semibold text-slate-800">{n.title}</span>
                      <span className="block truncate text-[11px] text-slate-500">{n.body}</span>
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </AppWindow>
  );
}
