"use client";

import Link from "next/link";
import { Fragment, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowUp, MessageCircle, RotateCcw, X } from "lucide-react";
import { LogoMark } from "@/components/layout/Logo";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { useContent } from "@/components/content/ContentProvider";
import { whatsappLink } from "@/lib/content-schema";
import { visibleReply } from "@/lib/chat-protocol";
import { cn } from "@/lib/utils";

type Msg = { role: "user" | "assistant"; text: string };

const STORE_KEY = "riq-chat-v1";
const TEASER_KEY = "riq-chat-teaser-seen";
const ease = [0.2, 0.7, 0.2, 1] as const;

const GREETING =
  "Hi! I'm RooftopIQ's AI assistant. Tell me about your store, like the CRM you use, how your BDC runs or where leads slip through, and I'll show you exactly how we'd fit in.";

const SUGGESTIONS = [
  "We already use VinSolutions. Do we have to switch CRMs?",
  "We run our own BDC campaigns. What would you add?",
  "Can the AI answer our service calls after hours?",
  "How does the free trial work?",
];

/* ── Tiny, safe formatter: **bold**, "- " bullets, links. No HTML injection. ── */

function inline(text: string, keyBase: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /(\*\*[^*]+\*\*)|(https?:\/\/[^\s)]+[^\s).,!?])|((?<![\w/])\/(?:contact|demo|pricing|about|solutions\/[a-z-]+)\b)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const k = `${keyBase}-${i++}`;
    if (m[1]) out.push(<strong key={k}>{m[1].slice(2, -2)}</strong>);
    else {
      const href = m[2] ?? m[3];
      const internal = !m[2] || href.startsWith(window.location.origin);
      out.push(
        internal ? (
          <Link
            key={k}
            href={href.replace(window.location.origin, "") || "/"}
            className="font-semibold text-brand-700 underline underline-offset-2"
          >
            {href.replace(/^https?:\/\//, "")}
          </Link>
        ) : (
          <a
            key={k}
            href={href}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="font-semibold text-brand-700 underline underline-offset-2"
          >
            {href.replace(/^https?:\/\//, "")}
          </a>
        ),
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function Formatted({ text }: { text: string }) {
  const blocks: ReactNode[] = [];
  let list: string[] = [];
  const flush = (k: number) => {
    if (!list.length) return;
    blocks.push(
      <ul key={`ul-${k}`} className="my-1.5 space-y-1 pl-1">
        {list.map((item, j) => (
          <li key={j} className="flex gap-2">
            <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" aria-hidden="true" />
            <span>{inline(item, `li-${k}-${j}`)}</span>
          </li>
        ))}
      </ul>,
    );
    list = [];
  };
  text.split("\n").forEach((line, k) => {
    const bullet = line.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (bullet) {
      list.push(bullet[1]);
      return;
    }
    flush(k);
    if (line.trim()) blocks.push(<p key={`p-${k}`}>{inline(line.replace(/^#+\s*/, ""), `p-${k}`)}</p>);
  });
  flush(-1);
  return (
    <div className="space-y-2">
      {blocks.map((b, i) => (
        <Fragment key={i}>{b}</Fragment>
      ))}
    </div>
  );
}

function Avatar({ className }: { className?: string }) {
  return (
    <span className={cn("flex shrink-0 items-center justify-center rounded-full bg-navy-900 ring-2 ring-white", className)}>
      <LogoMark className="h-[60%] w-[60%]" variant="emerald" />
    </span>
  );
}

/**
 * Site-wide AI chat: a launcher, a one-time teaser bubble, and a chat panel that streams
 * answers from /api/chat. The conversation is kept for the browser session.
 */
export function ChatWidget() {
  const content = useContent();
  const whatsapp = whatsappLink(content);
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryText, setRetryText] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Restore the conversation after a full page load.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE_KEY) || "[]");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser-only storage once on mount
      if (Array.isArray(saved) && saved.length) setMessages(saved.slice(-30));
    } catch {}
  }, []);

  useEffect(() => {
    if (busy) return;
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {}
  }, [messages, busy]);

  // Show the teaser once per session, a few seconds after the first visit.
  useEffect(() => {
    if (sessionStorage.getItem(TEASER_KEY)) return;
    const t = setTimeout(() => setTeaser(true), 6000);
    return () => clearTimeout(t);
  }, []);

  const dismissTeaser = () => {
    setTeaser(false);
    try {
      sessionStorage.setItem(TEASER_KEY, "1");
    } catch {}
  };

  const openChat = useCallback(() => {
    setOpen(true);
    setTeaser(false);
    try {
      sessionStorage.setItem(TEASER_KEY, "1");
    } catch {}
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 250);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Keep the newest message in view.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: busy ? "auto" : "smooth" });
  }, [messages, busy, open, error]);

  const send = async (raw: string, retry = false) => {
    const text = raw.trim().slice(0, 1500);
    if (!text || busy) return;
    setError(null);
    setRetryText(null);
    if (!retry) setInput("");
    const base = retry && messages[messages.length - 1]?.role === "user" ? messages.slice(0, -1) : messages;
    const history: Msg[] = [...base, { role: "user", text }];
    setMessages([...history, { role: "assistant", text: "" }]);
    setBusy(true);
    const ctrl = new AbortController();
    abortRef.current = ctrl;

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: ctrl.signal,
      });
      if (!res.ok || !res.body) {
        throw new Error(res.status === 429 ? "rate" : "down");
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let received = "";
      let reply = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        received += decoder.decode(value, { stream: true });
        const v = visibleReply(received);
        if (v.failed) throw new Error("down");
        // If the server switched models mid-reply, this starts over from an empty bubble.
        reply = v.text;
        setMessages([...history, { role: "assistant", text: reply }]);
      }
      if (!reply.trim()) throw new Error("down");
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
      setMessages(history);
      setRetryText(text);
      setError(
        (e as Error).message === "rate"
          ? "You're sending messages quickly. Please wait a few minutes and try again."
          : "The AI assistant is unavailable right now. Please try again, or reach our team directly.",
      );
    } finally {
      setBusy(false);
      abortRef.current = null;
    }
  };

  const reset = () => {
    abortRef.current?.abort();
    setMessages([]);
    setError(null);
    setBusy(false);
    inputRef.current?.focus();
  };

  const thinking = busy && messages[messages.length - 1]?.text === "";
  const showSuggestions = messages.length === 0;

  return (
    <MotionConfig reducedMotion="user">
      {/* Teaser bubble */}
      <AnimatePresence>
        {teaser && !open && (
          <motion.div
            className="fixed right-5 bottom-[5.5rem] z-50 w-[min(300px,calc(100vw-2.5rem))] sm:right-6 sm:bottom-24"
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.3, ease }}
            style={{ transformOrigin: "bottom right" }}
          >
            <div className="relative rounded-2xl rounded-br-md bg-white p-4 pr-9 shadow-[0_20px_50px_-15px_rgb(7_18_36/0.45)] ring-1 ring-navy-900/10">
              <button
                type="button"
                onClick={dismissTeaser}
                aria-label="Dismiss"
                className="absolute top-2 right-2 rounded-full p-1 text-slate-400 transition-colors hover:bg-paper hover:text-navy-900"
              >
                <X className="h-4 w-4" />
              </button>
              <button type="button" onClick={openChat} className="flex items-start gap-3 text-left">
                <Avatar className="h-9 w-9" />
                <span className="text-[14.5px] leading-snug text-navy-900">
                  <b className="block">Running a BDC or a CRM already?</b>
                  <span className="text-slate-600">Ask our AI how RooftopIQ fits around it.</span>
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher */}
      <AnimatePresence>
        {!open && (
          <motion.button
            type="button"
            onClick={openChat}
            aria-label="Chat with RooftopIQ AI"
            aria-expanded={open}
            className="group fixed right-5 bottom-5 z-50 flex h-14 items-center gap-2.5 rounded-full bg-navy-900 pr-5 pl-2 text-white shadow-[0_16px_40px_-10px_rgb(7_18_36/0.6)] ring-1 ring-white/10 transition-colors hover:bg-navy-800 sm:right-6 sm:bottom-6"
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ duration: 0.25, ease }}
          >
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-brand-500 text-navy-950">
              <MessageCircle className="h-5 w-5" strokeWidth={2.2} />
              <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
                <span className="absolute inset-0 animate-ping-slow rounded-full bg-brand-300" />
                <span className="relative h-3 w-3 rounded-full bg-brand-300 ring-2 ring-navy-900" />
              </span>
            </span>
            <span className="text-[15px] font-semibold">Ask our AI</span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="RooftopIQ AI chat"
            className="fixed inset-0 z-[60] flex flex-col overflow-hidden bg-white sm:inset-auto sm:right-6 sm:bottom-6 sm:h-[min(640px,calc(100dvh-3rem))] sm:w-[400px] sm:rounded-[24px] sm:shadow-[0_30px_80px_-20px_rgb(7_18_36/0.55)] sm:ring-1 sm:ring-navy-900/10"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.3, ease }}
            style={{ transformOrigin: "bottom right" }}
          >
            {/* Header */}
            <div className="relative overflow-hidden bg-navy-900 px-4 py-3.5 text-white">
              <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="relative flex items-center gap-3">
                <Avatar className="h-10 w-10 ring-white/10" />
                <div className="min-w-0 flex-1">
                  <p className="font-display text-[16px] font-semibold">RooftopIQ AI</p>
                  <p className="flex items-center gap-1.5 text-[12.5px] text-slate-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-400" aria-hidden="true" /> Online, replies in seconds
                  </p>
                </div>
                {whatsapp && (
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Talk to a person on WhatsApp"
                    title="Talk to a person on WhatsApp"
                    className="rounded-full p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-[#25D366]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                  </a>
                )}
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={reset}
                    aria-label="Start a new conversation"
                    title="New conversation"
                    className="rounded-full p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close chat"
                  className="rounded-full p-2 text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-paper/60 px-4 py-4" aria-live="polite">
              <div className="flex items-end gap-2">
                <Avatar className="h-7 w-7" />
                <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-[14.5px] leading-relaxed text-navy-900 ring-1 ring-navy-900/[0.06]">
                  {GREETING}
                </div>
              </div>

              {showSuggestions && (
                <div className="flex flex-col items-end gap-2 pt-1">
                  {SUGGESTIONS.map((s, i) => (
                    <motion.button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="max-w-[85%] rounded-2xl rounded-br-md bg-white px-3.5 py-2 text-left text-[14px] font-medium text-navy-800 ring-1 ring-brand-300 transition-colors hover:bg-brand-50"
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.15 + i * 0.07, ease }}
                    >
                      {s}
                    </motion.button>
                  ))}
                </div>
              )}

              {messages.map((m, i) =>
                m.role === "user" ? (
                  <div key={i} className="flex justify-end">
                    <div className="max-w-[85%] rounded-2xl rounded-br-md bg-navy-900 px-3.5 py-2.5 text-[14.5px] leading-relaxed whitespace-pre-wrap text-white">
                      {m.text}
                    </div>
                  </div>
                ) : m.text ? (
                  <div key={i} className="flex items-end gap-2">
                    <Avatar className="h-7 w-7" />
                    <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-[14.5px] leading-relaxed text-navy-900 ring-1 ring-navy-900/[0.06]">
                      <Formatted text={m.text} />
                    </div>
                  </div>
                ) : null,
              )}

              {thinking && (
                <div className="flex items-end gap-2" aria-label="AI is typing">
                  <Avatar className="h-7 w-7" />
                  <div className="flex gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3.5 ring-1 ring-navy-900/[0.06]">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="h-2 w-2 rounded-full bg-slate-400"
                        animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {error && (
                <div className="rounded-xl bg-rose-50 px-3.5 py-3 text-[13.5px] text-rose-800 ring-1 ring-rose-200">
                  {error}
                  <div className="mt-2 flex flex-wrap gap-x-3 gap-y-2">
                    {retryText && (
                      <button type="button" onClick={() => send(retryText, true)} className="font-semibold underline">
                        Try again
                      </button>
                    )}
                    {whatsapp && (
                      <a
                        href={whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold underline"
                      >
                        <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
                      </a>
                    )}
                    <Link href="/contact" onClick={() => setOpen(false)} className="font-semibold underline">
                      Contact the team
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Composer */}
            <form
              className="border-t border-navy-900/10 bg-white px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
            >
              <div className="flex items-end gap-2 rounded-2xl bg-paper px-3 py-2 ring-1 ring-navy-900/10 focus-within:ring-2 focus-within:ring-brand-400">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      send(input);
                    }
                  }}
                  rows={1}
                  maxLength={1500}
                  placeholder="Ask about your CRM, BDC, service drive…"
                  aria-label="Your message"
                  aria-describedby="chat-privacy-notice"
                  className="field-sizing-content max-h-32 min-h-[24px] flex-1 resize-none bg-transparent py-1 text-[15px] text-navy-900 placeholder:text-slate-400 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || busy}
                  aria-label="Send"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500 text-navy-950 transition-[background-color,opacity] hover:bg-brand-400 disabled:opacity-40"
                >
                  <ArrowUp className="h-5 w-5" strokeWidth={2.5} />
                </button>
              </div>
              <p id="chat-privacy-notice" className="mt-2 px-1 text-xs leading-snug text-slate-600">
                Don&apos;t share customer details, financing information, or passwords.{" "}
                <Link href="/privacy#ai-website-chat" onClick={() => setOpen(false)} className="font-semibold text-brand-700 underline underline-offset-2">
                  Privacy
                </Link>
              </p>
              <p className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-1 text-[11.5px] text-slate-500">
                <span>AI answers can be wrong. Our team confirms details.</span>
                <Link href="/contact" onClick={() => setOpen(false)} className="font-semibold text-brand-700 hover:underline">
                  Start {content.trial.days}-day free trial
                </Link>
              </p>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
