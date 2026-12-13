"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState, useSyncExternalStore } from "react";
import { Building2, Download, Inbox, LogOut, Mail, Phone, RefreshCw, Search, Trash2 } from "lucide-react";
import type { StoredLead } from "@/lib/leads";
import { WhatsAppIcon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

const subscribeNoop = () => () => {};

/** Formats in the viewer's own timezone once running in the browser. */
function useIsClient() {
  return useSyncExternalStore(subscribeNoop, () => true, () => false);
}

export function LeadInbox({ leads, storeConfigured }: { leads: StoredLead[]; storeConfigured: boolean }) {
  const router = useRouter();
  const isClient = useIsClient();
  const [query, setQuery] = useState("");
  const [deleting, setDeleting] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return leads;
    return leads.filter((l) =>
      [l.name, l.email, l.phone, l.dealership, l.role, l.message, ...(l.interests ?? [])]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [leads, query]);

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    return isClient
      ? d.toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })
      : d.toISOString().slice(0, 16).replace("T", " ") + " UTC";
  };

  async function remove(lead: StoredLead) {
    if (!confirm(`Delete the lead from ${lead.name} (${lead.dealership})? This can't be undone.`)) return;
    setDeleting(lead.pathname);
    const res = await fetch("/api/admin/leads", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pathname: lead.pathname }),
    }).catch(() => null);
    setDeleting(null);
    if (!res?.ok) alert("Couldn't delete that lead. Please try again.");
    router.refresh();
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => null);
    router.refresh();
  }

  function refresh() {
    setRefreshing(true);
    router.refresh();
    setTimeout(() => setRefreshing(false), 800);
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Demo requests</h1>
          <p className="mt-1 text-slate-500">
            {leads.length} lead{leads.length === 1 ? "" : "s"} from your website&apos;s &ldquo;Book a demo&rdquo; form
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={refresh}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
          >
            <RefreshCw className={cn("h-4 w-4", refreshing && "animate-spin")} /> Refresh
          </button>
          <a
            href="/api/admin/leads"
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
          >
            <Download className="h-4 w-4" /> Export CSV
          </a>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </div>

      {!storeConfigured && (
        <p className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-900 ring-1 ring-amber-200">
          Lead storage isn&apos;t connected. Connect a Blob store to this project in Vercel → Storage.
        </p>
      )}

      <div className="relative mt-8">
        <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, email, dealership or message…"
          aria-label="Search leads"
          className="h-12 w-full rounded-2xl bg-white pr-4 pl-11 text-[15px] ring-1 ring-slate-200 focus:ring-2 focus:ring-brand-500 focus:outline-none"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 flex flex-col items-center rounded-3xl bg-white px-6 py-16 text-center ring-1 ring-slate-200">
          <Inbox className="h-10 w-10 text-slate-300" />
          <p className="mt-3 font-semibold text-slate-700">{leads.length ? "No leads match your search" : "No leads yet"}</p>
          <p className="mt-1 text-sm text-slate-500">
            {leads.length ? "Try a different search." : "New demo requests from the website will appear here."}
          </p>
        </div>
      ) : (
        <ul className="mt-6 space-y-4">
          {filtered.map((l) => {
            const digits = (l.phone || "").replace(/\D/g, "");
            return (
              <li key={l.pathname} className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-lg font-bold text-slate-900">{l.name}</p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-sm text-slate-600">
                      <Building2 className="h-4 w-4 text-slate-400" />
                      <span className="font-medium">{l.dealership}</span>
                      {l.role && <span className="text-slate-400">· {l.role}</span>}
                      {l.rooftops && <span className="text-slate-400">· {l.rooftops} rooftop(s)</span>}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <time dateTime={l.receivedAt} className="text-sm text-slate-500">
                      {formatDate(l.receivedAt)}
                    </time>
                    <button
                      type="button"
                      onClick={() => remove(l)}
                      disabled={deleting === l.pathname}
                      className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-50"
                      aria-label={`Delete lead from ${l.name}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <a
                    href={`mailto:${l.email}?subject=${encodeURIComponent("Your demo request")}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 ring-1 ring-slate-200 hover:bg-white"
                  >
                    <Mail className="h-4 w-4 text-brand-600" /> {l.email}
                  </a>
                  {l.phone && (
                    <a
                      href={`tel:${l.phone.replace(/[^\d+]/g, "")}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 ring-1 ring-slate-200 hover:bg-white"
                    >
                      <Phone className="h-4 w-4 text-brand-600" /> {l.phone}
                    </a>
                  )}
                  {digits.length >= 10 && (
                    <a
                      href={`https://wa.me/${digits.length === 10 ? "1" + digits : digits}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 ring-1 ring-slate-200 hover:bg-white"
                    >
                      <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp
                    </a>
                  )}
                </div>

                {l.interests?.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {l.interests.map((i) => (
                      <span key={i} className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700 ring-1 ring-brand-100">
                        {i}
                      </span>
                    ))}
                  </div>
                )}

                {l.message && (
                  <p className="mt-4 rounded-xl bg-slate-50 p-4 text-[15px] leading-relaxed whitespace-pre-line text-slate-700">
                    {l.message}
                  </p>
                )}
                {l.source && <p className="mt-3 text-xs text-slate-400">Submitted from {l.source}</p>}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
