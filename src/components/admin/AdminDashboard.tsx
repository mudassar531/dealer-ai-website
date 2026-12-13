"use client";

import { useState } from "react";
import { motion } from "motion/react";
import type { StoredLead } from "@/lib/leads";
import type { SiteContent } from "@/lib/content-schema";
import { LeadInbox } from "./LeadInbox";
import { ContentEditor } from "./ContentEditor";
import { cn } from "@/lib/utils";

const tabs = [
  { id: "leads", label: "Trial requests" },
  { id: "content", label: "Website content" },
] as const;

export function AdminDashboard({
  leads,
  content,
  storeConfigured,
}: {
  leads: StoredLead[];
  content: SiteContent;
  storeConfigured: boolean;
}) {
  const [tab, setTab] = useState<(typeof tabs)[number]["id"]>("leads");
  return (
    <div>
      <div role="tablist" aria-label="Admin sections" className="mb-8 inline-flex rounded-full bg-white p-1 ring-1 ring-navy-900/10">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "relative rounded-full px-5 py-2 text-sm font-semibold transition-colors",
              tab === t.id ? "text-white" : "text-slate-600 hover:text-navy-900",
            )}
          >
            {tab === t.id && (
              <motion.span layoutId="admin-tab" className="absolute inset-0 rounded-full bg-navy-900" transition={{ type: "spring", stiffness: 500, damping: 38 }} />
            )}
            <span className="relative">
              {t.label}
              {t.id === "leads" && leads.length > 0 && <span className="ml-1.5 text-xs opacity-70">{leads.length}</span>}
            </span>
          </button>
        ))}
      </div>
      {tab === "leads" ? (
        <LeadInbox leads={leads} storeConfigured={storeConfigured} />
      ) : (
        <ContentEditor content={content} storeConfigured={storeConfigured} />
      )}
    </div>
  );
}
