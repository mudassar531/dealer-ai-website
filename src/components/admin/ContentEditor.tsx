"use client";

import { useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowUp, CheckCircle2, ChevronDown, ExternalLink, LoaderCircle, Plus, Trash2 } from "lucide-react";
import { contentSchema, type Field, type Section, type SiteContent } from "@/lib/content-schema";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Draft = Record<string, unknown>;
type Status = { kind: "idle" } | { kind: "saving" } | { kind: "saved" } | { kind: "error"; message: string };

export function ContentEditor({ content, storeConfigured }: { content: SiteContent; storeConfigured: boolean }) {
  const [saved, setSaved] = useState<Draft>(() => structuredClone(content) as unknown as Draft);
  const [draft, setDraft] = useState<Draft>(() => structuredClone(content) as unknown as Draft);
  const [open, setOpen] = useState<string | null>("announcement");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const dirty = useMemo(() => JSON.stringify(saved) !== JSON.stringify(draft), [saved, draft]);

  const setSection = (key: string, value: unknown) => {
    setDraft((d) => ({ ...d, [key]: value }));
    if (status.kind !== "saving") setStatus({ kind: "idle" });
  };

  async function publish() {
    setStatus({ kind: "saving" });
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(draft),
    }).catch(() => null);
    const json = await res?.json().catch(() => null);
    if (res?.ok && json?.ok) {
      setSaved(json.content);
      setDraft(json.content);
      setStatus({ kind: "saved" });
      return;
    }
    setStatus({
      kind: "error",
      message:
        res?.status === 401
          ? "Your session expired. Sign in again to publish."
          : res?.status === 503
            ? "Content storage isn't connected to this deployment."
            : "Couldn't publish. Nothing was changed on the website. Try again.",
    });
  }

  return (
    <div className="pb-28">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-navy-900">Website content</h1>
          <p className="mt-1 text-slate-500">Edit text, contact details, reviews and plans. Publishing updates the live website right away.</p>
        </div>
        <a href="/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-800 hover:text-navy-950">
          View website <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      {!storeConfigured && (
        <p className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200">
          Content storage isn&apos;t connected, so changes can&apos;t be published from here.
        </p>
      )}

      <div className="mt-8 space-y-3">
        {contentSchema.map((section) => {
          const isOpen = open === section.key;
          return (
            <div key={section.key} className="overflow-hidden rounded-2xl bg-white ring-1 ring-navy-900/10" data-section={section.key}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : section.key)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-paper/60"
              >
                <span>
                  <span className="block font-display text-lg font-semibold text-navy-900">{section.title}</span>
                  <span className="block text-sm text-slate-500">{section.description}</span>
                </span>
                <ChevronDown className={cn("h-5 w-5 shrink-0 text-slate-400 transition-transform", isOpen && "rotate-180")} />
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-navy-900/10 px-5 py-5">
                      {section.kind === "object" ? (
                        <ObjectFields
                          fields={section.fields}
                          value={draft[section.key] as Draft}
                          onChange={(v) => setSection(section.key, v)}
                          idPrefix={section.key}
                        />
                      ) : (
                        <ListEditor section={section} value={draft[section.key] as Draft[]} onChange={(v) => setSection(section.key, v)} />
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Publish bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-900/10 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3.5">
          <p className="text-sm" role="status" aria-live="polite">
            {status.kind === "saved" && !dirty ? (
              <span className="inline-flex items-center gap-1.5 font-semibold text-brand-700">
                <CheckCircle2 className="h-4 w-4" /> Published. The website is showing your changes.
              </span>
            ) : status.kind === "error" ? (
              <span className="font-semibold text-rose-700">{status.message}</span>
            ) : dirty ? (
              <span className="font-semibold text-amber-700">You have unpublished changes</span>
            ) : (
              <span className="text-slate-500">Everything is published</span>
            )}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={!dirty || status.kind === "saving"}
              onClick={() => {
                setDraft(structuredClone(saved));
                setStatus({ kind: "idle" });
              }}
              className={buttonClasses("ghost", "md")}
            >
              Discard
            </button>
            <button
              type="button"
              disabled={!dirty || status.kind === "saving" || !storeConfigured}
              onClick={publish}
              className={buttonClasses("primary", "md")}
            >
              {status.kind === "saving" ? (
                <>
                  <LoaderCircle className="h-4 w-4 animate-spin" /> Publishing…
                </>
              ) : (
                "Save and publish"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ObjectFields({
  fields,
  value,
  onChange,
  idPrefix,
}: {
  fields: Field[];
  value: Draft;
  onChange: (v: Draft) => void;
  idPrefix: string;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => (
        <FieldInput
          key={f.key}
          id={`${idPrefix}-${f.key}`}
          field={f}
          value={value?.[f.key]}
          onChange={(v) => onChange({ ...value, [f.key]: v })}
        />
      ))}
    </div>
  );
}

function FieldInput({ id, field: f, value, onChange }: { id: string; field: Field; value: unknown; onChange: (v: unknown) => void }) {
  const wide = f.type === "textarea" || f.type === "lines";
  const inputCls =
    "mt-1.5 w-full rounded-xl bg-paper px-3.5 py-2.5 text-[15px] text-navy-900 ring-1 ring-navy-900/15 placeholder:text-slate-400 focus:bg-white focus:ring-2 focus:ring-brand-500 focus:outline-none";

  if (f.type === "toggle") {
    const on = Boolean(value);
    return (
      <div className="flex items-start gap-3 sm:col-span-2">
        <button
          id={id}
          type="button"
          role="switch"
          aria-checked={on}
          onClick={() => onChange(!on)}
          className={cn("relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-colors", on ? "bg-brand-500" : "bg-slate-300")}
        >
          <motion.span
            layout
            transition={{ type: "spring", stiffness: 600, damping: 35 }}
            className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow", on ? "right-0.5" : "left-0.5")}
          />
        </button>
        <label htmlFor={id} className="text-sm">
          <span className="font-medium text-navy-900">{f.label}</span>
          {f.help && <span className="block text-slate-500">{f.help}</span>}
        </label>
      </div>
    );
  }

  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={id} className="text-sm font-medium text-navy-800">
        {f.label}
      </label>
      {f.type === "textarea" ? (
        <textarea id={id} rows={3} value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} className={inputCls} />
      ) : f.type === "lines" ? (
        <textarea
          id={id}
          rows={5}
          value={Array.isArray(value) ? value.join("\n") : ""}
          onChange={(e) => onChange(e.target.value.split("\n"))}
          className={inputCls}
        />
      ) : f.type === "number" ? (
        <input
          id={id}
          type="number"
          min={f.min}
          max={f.max}
          value={Number(value ?? f.min)}
          onChange={(e) => onChange(e.target.value === "" ? f.min : Number(e.target.value))}
          className={inputCls}
        />
      ) : (
        <input
          id={id}
          type={f.type === "email" ? "email" : f.type === "url" ? "text" : "text"}
          inputMode={f.type === "digits" ? "numeric" : undefined}
          value={String(value ?? "")}
          onChange={(e) => onChange(e.target.value)}
          className={inputCls}
        />
      )}
      {f.help && <p className="mt-1 text-xs text-slate-500">{f.help}</p>}
    </div>
  );
}

function ListEditor({
  section,
  value,
  onChange,
}: {
  section: Extract<Section, { kind: "list" }>;
  value: Draft[];
  onChange: (v: Draft[]) => void;
}) {
  const items = Array.isArray(value) ? value : [];
  const move = (i: number, dir: -1 | 1) => {
    const next = [...items];
    const j = i + dir;
    if (j < 0 || j >= next.length) return;
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  return (
    <div className="space-y-3">
      {items.length === 0 && <p className="text-sm text-slate-500">No {section.itemLabel}s yet.</p>}
      <AnimatePresence initial={false}>
        {items.map((item, i) => (
          <motion.div
            key={i}
            layout
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0 }}
            className="rounded-xl bg-paper/70 p-4 ring-1 ring-navy-900/10"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="truncate font-semibold text-navy-900">
                {String(item[section.titleKey] || `New ${section.itemLabel}`)}
                {section.key === "reviews" && (
                  <span className={cn("ml-2 text-xs font-semibold", item.approved ? "text-brand-700" : "text-slate-400")}>
                    {item.approved ? "Shown" : "Hidden"}
                  </span>
                )}
              </p>
              <div className="flex shrink-0 gap-1">
                <IconBtn label="Move up" onClick={() => move(i, -1)} disabled={i === 0}>
                  <ArrowUp className="h-4 w-4" />
                </IconBtn>
                <IconBtn label="Move down" onClick={() => move(i, 1)} disabled={i === items.length - 1}>
                  <ArrowDown className="h-4 w-4" />
                </IconBtn>
                <IconBtn
                  label={`Delete ${section.itemLabel}`}
                  onClick={() => {
                    if (confirm(`Delete this ${section.itemLabel}?`)) onChange(items.filter((_, j) => j !== i));
                  }}
                  danger
                >
                  <Trash2 className="h-4 w-4" />
                </IconBtn>
              </div>
            </div>
            <ObjectFields
              fields={section.fields}
              value={item}
              onChange={(v) => onChange(items.map((it, j) => (j === i ? v : it)))}
              idPrefix={`${section.key}-${i}`}
            />
          </motion.div>
        ))}
      </AnimatePresence>
      <button
        type="button"
        disabled={items.length >= section.max}
        onClick={() => onChange([...items, structuredClone(section.newItem) as Draft])}
        className={buttonClasses("secondary", "sm")}
      >
        <Plus className="h-4 w-4" /> Add {section.itemLabel}
      </button>
      {items.length >= section.max && <p className="text-xs text-slate-500">Up to {section.max} {section.itemLabel}s.</p>}
    </div>
  );
}

function IconBtn({
  label,
  onClick,
  disabled,
  danger,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 transition-colors disabled:opacity-30",
        danger ? "hover:bg-rose-50 hover:text-rose-600" : "hover:bg-white hover:text-navy-900",
      )}
    >
      {children}
    </button>
  );
}
