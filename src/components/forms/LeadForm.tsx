"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2, LoaderCircle, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { buttonClasses } from "@/components/ui/Button";
import { useContent } from "@/components/content/ContentProvider";
import { whatsappLink } from "@/lib/content-schema";
import { cn } from "@/lib/utils";

const interestOptions = [
  "AI voice agent",
  "AI chat & SMS",
  "Dealer CRM",
  "Lead generation & ads",
  "Service department AI",
  "Reviews & reputation",
];

const roles = ["Dealer principal / owner", "General manager", "Sales manager", "BDC / internet manager", "Service director", "Marketing manager", "Other"];
const rooftopOptions = ["1", "2–5", "6–20", "20+"];

type Status = "idle" | "sending" | "sent" | "error";

export function LeadForm({ className, compact = false }: { className?: string; compact?: boolean }) {
  const content = useContent();
  const site = { contactEmail: content.contact.email, bookingUrl: content.contact.bookingUrl };
  const whatsappUrl = whatsappLink(content);
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [interests, setInterests] = useState<string[]>([]);
  const startedAt = useRef(0);

  // Time-on-page spam check: bots tend to submit instantly after load.
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;

    const errors: Record<string, string> = {};
    if ((data.name ?? "").trim().length < 2) errors.name = "Please enter your name.";
    if ((data.dealership ?? "").trim().length < 2) errors.dealership = "Please enter your dealership.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((data.email ?? "").trim())) errors.email = "Please enter a valid email.";
    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      form.querySelector<HTMLInputElement>(`[name="${Object.keys(errors)[0]}"]`)?.focus();
      return;
    }

    setStatus("sending");
    setFieldErrors({});
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, interests, source: pathname, startedAt: startedAt.current }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok) {
        setStatus("sent");
        // A sent form is a result, for Google Analytics and for the ad that brought it. Nothing the visitor typed goes with it.
        const { gtag } = window as Window & { gtag?: (...args: unknown[]) => void };
        gtag?.("event", "generate_lead", { form: "free_trial" });
        gtag?.("event", "conversion", { send_to: "AW-18648220219/YCHuCNC2xdQdELuElbxF" });
        form.reset();
        setInterests([]);
        return;
      }
      if (res.status === 422 && json.fields) {
        setFieldErrors(json.fields);
        setStatus("idle");
        return;
      }
      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className={cn("rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-navy-900/10", className)}>
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
        <h3 className="mt-4 font-display text-2xl font-bold text-navy-900">Your trial request is in</h3>
        <p className="mt-2 text-slate-600">
          We&apos;ll email you to set up your kickoff and start your {content.trial.days}-day trial.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {site.bookingUrl && (
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary")}>
              Pick a time now
            </a>
          )}
          {whatsappUrl && (
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses("secondary")}>
              <WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> Message us on WhatsApp
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn("relative rounded-3xl bg-white p-6 text-navy-900 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.5)] ring-1 ring-navy-900/10 sm:p-8", className)}
      noValidate
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Input name="name" label="Full name" autoComplete="name" required error={fieldErrors.name} />
        <Input name="dealership" label="Dealership" autoComplete="organization" required error={fieldErrors.dealership} />
        <Input name="email" type="email" label="Work email" autoComplete="email" required error={fieldErrors.email} />
        <Input name="phone" type="tel" label="Phone (optional)" autoComplete="tel" />
        {!compact && (
          <>
            <Select name="role" label="Your role" options={roles} />
            <Select name="rooftops" label="Rooftops" options={rooftopOptions} />
          </>
        )}
      </div>

      <fieldset className="mt-5">
        <legend className="text-sm font-medium text-navy-800">What are you interested in?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {interestOptions.map((opt) => {
            const on = interests.includes(opt);
            return (
              <button
                key={opt}
                type="button"
                aria-pressed={on}
                onClick={() => setInterests((cur) => (on ? cur.filter((i) => i !== opt) : [...cur, opt]))}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-[13px] font-medium ring-1 transition-colors",
                  on
                    ? "bg-navy-900 text-white ring-navy-900"
                    : "bg-white text-slate-600 ring-navy-900/15 hover:ring-slate-300",
                )}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </fieldset>

      {!compact && (
        <div className="mt-5">
          <label htmlFor="lead-message" className="text-sm font-medium text-navy-800">
            Anything we should know? (optional)
          </label>
          <textarea
            id="lead-message"
            name="message"
            rows={3}
            placeholder="e.g. We miss a lot of calls on Saturdays and use VinSolutions."
            className="mt-1.5 w-full rounded-xl bg-paper px-4 py-3 text-[15px] text-slate-900 ring-1 ring-navy-900/15 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
          />
        </div>
      )}

      {/* Honeypot: hidden from people, tempting for bots */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {status === "error" && (
        <div className="mt-5 rounded-xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200" role="alert">
          <p className="font-semibold">Sorry, the form couldn&apos;t be sent right now.</p>
          <p className="mt-1">Please reach us directly and we&apos;ll respond quickly:</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {site.contactEmail && (
              <a
                href={`mailto:${site.contactEmail}?subject=${encodeURIComponent("Demo request")}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-semibold ring-1 ring-amber-200"
              >
                <Mail className="h-4 w-4" /> {site.contactEmail}
              </a>
            )}
            {whatsappUrl && (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 font-semibold ring-1 ring-amber-200"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp
              </a>
            )}
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className={buttonClasses("primary", "lg", "mt-6 w-full")}
      >
        {status === "sending" ? (
          <>
            <LoaderCircle className="h-5 w-5 animate-spin" /> Sending…
          </>
        ) : (
          "Start my free trial"
        )}
      </button>
      <p className="mt-3 text-center text-xs leading-relaxed text-slate-500">
        By submitting, you agree that we may contact you about your request by email, phone or WhatsApp. No spam,
        ever. See our{" "}
        <a href="/privacy" className="underline hover:text-navy-800">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}

function Input({
  name,
  label,
  type = "text",
  required,
  autoComplete,
  error,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  error?: string;
}) {
  const id = `lead-${name}`;
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-navy-800">
        {label}
        {required && <span className="text-brand-700"> *</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "mt-1.5 h-12 w-full rounded-xl bg-paper px-4 text-[15px] text-slate-900 ring-1 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-brand-500 focus:outline-none",
          error ? "ring-rose-400" : "ring-navy-900/15",
        )}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-rose-600">
          {error}
        </p>
      )}
    </div>
  );
}

function Select({ name, label, options }: { name: string; label: string; options: string[] }) {
  const id = `lead-${name}`;
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-navy-800">
        {label}
      </label>
      <select
        id={id}
        name={name}
        defaultValue=""
        className="mt-1.5 h-12 w-full appearance-none rounded-xl bg-paper bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2364748b%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat px-4 text-[15px] text-slate-900 ring-1 ring-navy-900/15 focus:bg-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
