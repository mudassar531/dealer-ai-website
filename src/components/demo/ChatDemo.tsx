"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarCheck, Database, RotateCcw, SendHorizontal, UserRound } from "lucide-react";
import { CarArt } from "@/components/mockups/primitives";
import { cn } from "@/lib/utils";

type Card =
  | { type: "vehicle"; title: string; meta: string; price: string }
  | { type: "booked"; title: string; meta: string }
  | { type: "handoff"; title: string; meta: string };

type Msg = { from: "ai" | "user"; text: string; card?: Card };

type Node = { reply: string; card?: Card; chips: string[] };

const nodes: Record<string, Node> = {
  start: {
    reply:
      "Hi! I'm Ava, the virtual assistant for Sample Motors. I can check inventory, value your trade or book a test drive. What can I help with?",
    chips: ["Is the 2024 Tacoma TRD available?", "What's my trade worth?", "Book a service appointment", "What are your hours?"],
  },
  available: {
    reply:
      "Yes! The 2024 Toyota Tacoma TRD Off-Road is on the lot and ready for a test drive. Want to see it today or tomorrow?",
    card: { type: "vehicle", title: "2024 Toyota Tacoma TRD Off-Road", meta: "18,420 mi · Stock #T2291", price: "$41,995" },
    chips: ["Tomorrow works", "Can I get financing?", "Value my trade too"],
  },
  trade: {
    reply: "Easy. What's the year, make, model and roughly how many miles?",
    chips: ["2019 Honda Civic, 62k miles", "2017 Ford Escape, 98k miles"],
  },
  tradeValue: {
    reply:
      "Thanks! Similar vehicles are trading in around $14,500–$16,000 right now. A manager confirms the final number in a 15-minute appraisal. Want me to book that with a test drive?",
    chips: ["Yes, book tomorrow", "Talk to a person"],
  },
  times: {
    reply: "Tomorrow I have 1:00 PM, 2:30 PM or 4:15 PM open. Which works best?",
    chips: ["1:00 PM", "2:30 PM", "4:15 PM"],
  },
  finance: {
    reply:
      "Our finance team works with several lenders and can find options for most credit situations. I don't quote rates in chat, so I'll have our finance manager text you with real numbers. Okay?",
    chips: ["Yes, text me", "Just book a test drive"],
  },
  handoff: {
    reply:
      "Done! Jessica from our finance team will text you within a few minutes. (In a real deployment, this is where your team takes over the conversation.)",
    card: { type: "handoff", title: "Handed to a person", meta: "Finance manager notified · full transcript attached" },
    chips: ["Book a test drive", "Start over"],
  },
  service: {
    reply: "I can book that. What does the vehicle need?",
    chips: ["Oil change", "Check engine light", "Tires / alignment"],
  },
  serviceTimes: {
    reply: "Next available: Tuesday at 8:00 AM or 10:30 AM. Would you like a loaner or will you wait?",
    chips: ["Tue 8:00 AM, I'll wait", "Tue 10:30 AM, loaner please"],
  },
  serviceBooked: {
    reply: "You're all set! I've texted you a confirmation and a reminder will go out the day before.",
    card: { type: "booked", title: "Service visit booked", meta: "Tuesday · added to the service schedule" },
    chips: ["What are your hours?", "Start over"],
  },
  hours: {
    reply: "Sales: Mon–Sat 9 AM–8 PM. Service: Mon–Fri 7 AM–6 PM and Sat 8 AM–2 PM. Anything else I can help with?",
    chips: ["Book a test drive", "Book a service appointment"],
  },
  fallback: {
    reply:
      "Good question! I'll have a product specialist confirm that for you. In the meantime, would you like to book a time to come see the vehicle?",
    chips: ["Book a test drive", "Talk to a person"],
  },
};

function route(input: string, last: string): string {
  const t = input.toLowerCase();
  if (/start over|restart|reset/.test(t)) return "start";
  if (/^(1:00|2:30|4:15)/.test(t) || /(tomorrow|yes, book)/.test(t)) return last === "times" ? "booked" : "times";
  if (/tue (8|10)/.test(t)) return "serviceBooked";
  if (/(oil|engine|tire|alignment|brake)/.test(t)) return last === "service" ? "serviceTimes" : "service";
  if (/(service|repair|maintenance)/.test(t)) return "service";
  if (/(text me|person|human|someone|manager|salesperson)/.test(t)) return "handoff";
  if (/(financ|credit|loan|rate|payment|apr)/.test(t)) return "finance";
  if (/\b(19|20)\d{2}\b.*(\d+\s?k\b|miles)/.test(t)) return "tradeValue";
  if (/(trade|worth|apprais|sell my)/.test(t)) return "trade";
  if (/(test drive|book|appointment|see it|come in|visit|schedule)/.test(t)) return "times";
  if (/(available|in stock|still have|tacoma|truck)/.test(t)) return "available";
  if (/(hour|open|close|when are you)/.test(t)) return "hours";
  if (/^(hi|hello|hey)/.test(t)) return "start";
  return "fallback";
}

export function ChatDemo({ className }: { className?: string }) {
  const [messages, setMessages] = useState<Msg[]>([{ from: "ai", text: nodes.start.reply }]);
  const [chips, setChips] = useState(nodes.start.chips);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState("");
  const [last, setLast] = useState("start");
  const [bookedTime, setBookedTime] = useState<string | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const send = (text: string) => {
    const clean = text.trim();
    if (!clean || typing) return;
    const key = route(clean, last);
    if (key === "start") {
      setMessages([{ from: "ai", text: nodes.start.reply }]);
      setChips(nodes.start.chips);
      setLast("start");
      setBookedTime(null);
      return;
    }
    setMessages((m) => [...m, { from: "user", text: clean }]);
    setChips([]);
    setTyping(true);
    let time = bookedTime;
    if (key === "booked") {
      time = clean.match(/(1:00|2:30|4:15) ?PM/i)?.[0] ?? "2:30 PM";
      setBookedTime(time);
    }
    timer.current = setTimeout(() => {
      setTyping(false);
      if (key === "booked") {
        setMessages((m) => [
          ...m,
          {
            from: "ai",
            text: `You're booked for tomorrow at ${time} with Marcus! I've texted you a confirmation and directions. Anything else?`,
            card: { type: "booked", title: "Test drive booked", meta: `Tomorrow ${time} · synced to CRM and calendar` },
          },
        ]);
        setChips(["Can I get financing?", "What are your hours?", "Start over"]);
      } else {
        const n = nodes[key];
        setMessages((m) => [...m, { from: "ai", text: n.reply, card: n.card }]);
        setChips(n.chips);
      }
      setLast(key);
    }, 900 + Math.min(clean.length * 12, 700));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
    setInput("");
  };

  return (
    <div className={cn("flex h-[560px] flex-col overflow-hidden rounded-3xl bg-white shadow-[0_30px_70px_-28px_rgb(7_18_36/0.45)] ring-1 ring-navy-900/10", className)}>
      <div className="flex items-center gap-3 bg-navy-900 px-5 py-4 text-white">
        <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 font-display text-sm font-bold text-navy-950">
          AI
          <span className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-navy-900" />
        </span>
        <div className="flex-1">
          <p className="font-semibold">Ava at Sample Motors</p>
          <p className="text-xs text-slate-400">AI assistant, replies right away</p>
        </div>
        <button
          type="button"
          onClick={() => send("start over")}
          className="flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold hover:bg-white/25"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Restart
        </button>
      </div>

      <div ref={scroller} className="flex-1 space-y-3 overflow-y-auto bg-paper p-4" aria-live="polite">
        <AnimatePresence initial={false}>
          {messages.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className={cn("flex flex-col", m.from === "user" ? "items-end" : "items-start")}
            >
              <p
                className={cn(
                  "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                  m.from === "user"
                    ? "rounded-br-sm bg-navy-900 text-white"
                    : "rounded-bl-sm bg-white text-slate-700 ring-1 ring-navy-900/10",
                )}
              >
                {m.text}
              </p>
              {m.card && <ChatCard card={m.card} />}
            </motion.div>
          ))}
        </AnimatePresence>
        {typing && (
          <div className="flex w-fit gap-1 rounded-2xl rounded-bl-sm bg-white px-4 py-3 ring-1 ring-navy-900/10" aria-label="Ava is typing">
            {[0, 1, 2].map((d) => (
              <span
                key={d}
                className="h-2 w-2 animate-bounce rounded-full bg-slate-400"
                style={{ animationDelay: `${d * 120}ms` }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-slate-100 bg-white p-3">
        {chips.length > 0 && (
          <div className="mb-2.5 flex flex-wrap gap-1.5">
            {chips.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => send(c)}
                className="rounded-full bg-white px-3 py-1.5 text-[13px] font-medium text-navy-800 ring-1 ring-navy-900/15 transition-all hover:-translate-y-px hover:ring-brand-500"
              >
                {c}
              </button>
            ))}
          </div>
        )}
        <form onSubmit={onSubmit} className="flex items-center gap-2">
          <label htmlFor="chat-demo-input" className="sr-only">
            Type a message
          </label>
          <input
            id="chat-demo-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a question, e.g. “Can I get financing?”"
            className="h-11 flex-1 rounded-full bg-paper px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
            autoComplete="off"
          />
          <button
            type="submit"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-500 text-navy-950 transition-colors hover:bg-brand-400 disabled:opacity-50"
            disabled={!input.trim() || typing}
            aria-label="Send"
          >
            <SendHorizontal className="h-[18px] w-[18px]" />
          </button>
        </form>
      </div>
    </div>
  );
}

function ChatCard({ card }: { card: Card }) {
  if (card.type === "vehicle") {
    return (
      <div className="mt-2 flex w-[85%] max-w-xs items-center gap-3 rounded-2xl bg-white p-3 ring-1 ring-navy-900/10">
        <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-lg bg-paper">
          <CarArt className="w-full px-1" color="#64748b" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-[13px] font-semibold text-slate-900">{card.title}</p>
          <p className="text-xs text-slate-500">{card.meta}</p>
          <p className="text-sm font-bold text-slate-900">{card.price}</p>
        </div>
      </div>
    );
  }
  const booked = card.type === "booked";
  return (
    <div
      className={cn(
        "mt-2 flex w-[85%] max-w-xs items-center gap-3 rounded-2xl p-3 ring-1",
        booked ? "bg-brand-50 ring-brand-200" : "bg-amber-50 ring-amber-200",
      )}
    >
      <span
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full",
          booked ? "bg-brand-500 text-navy-950" : "bg-amber-500 text-white",
        )}
      >
        {booked ? <CalendarCheck className="h-4 w-4" /> : <UserRound className="h-4 w-4" />}
      </span>
      <div className="min-w-0">
        <p className={cn("text-[13px] font-semibold", booked ? "text-brand-900" : "text-amber-900")}>{card.title}</p>
        <p className={cn("flex items-center gap-1 text-xs", booked ? "text-brand-800" : "text-amber-800")}>
          <Database className="h-3 w-3" /> {card.meta}
        </p>
      </div>
    </div>
  );
}
