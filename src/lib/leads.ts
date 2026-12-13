import "server-only";
import { del, get, list } from "@vercel/blob";

export type Lead = {
  id: string;
  receivedAt: string;
  name: string;
  email: string;
  phone: string;
  dealership: string;
  role: string;
  rooftops: string;
  interests: string[];
  message: string;
  source: string;
};

export type StoredLead = Lead & { pathname: string };

export const LEADS_PREFIX = "leads/";

export function leadStoreConfigured() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

/** All saved leads, newest first (up to `max`). */
export async function listLeads(max = 500): Promise<StoredLead[]> {
  if (!leadStoreConfigured()) return [];

  const blobs: { pathname: string; uploadedAt: Date }[] = [];
  let cursor: string | undefined;
  do {
    const page = await list({ prefix: LEADS_PREFIX, cursor, limit: 1000 });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);

  blobs.sort((a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime());

  const leads = await Promise.all(
    blobs.slice(0, max).map(async (b) => {
      try {
        const res = await get(b.pathname, { access: "private" });
        if (!res || res.statusCode !== 200) return null;
        const data = JSON.parse(await new Response(res.stream).text()) as Lead;
        return { ...data, pathname: b.pathname };
      } catch {
        return null;
      }
    }),
  );

  return leads.filter((l): l is StoredLead => l !== null);
}

export async function deleteLead(pathname: string) {
  if (!pathname.startsWith(LEADS_PREFIX) || pathname.includes("..")) {
    throw new Error("Invalid lead path");
  }
  await del(pathname);
}

export function leadsToCsv(leads: Lead[]) {
  const cols: (keyof Lead)[] = [
    "receivedAt",
    "name",
    "email",
    "phone",
    "dealership",
    "role",
    "rooftops",
    "interests",
    "message",
    "source",
  ];
  const esc = (v: unknown) => {
    const s = Array.isArray(v) ? v.join("; ") : String(v ?? "");
    // Neutralize spreadsheet formulas and quote every cell.
    const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
    return `"${safe.replace(/"/g, '""')}"`;
  };
  return [cols.join(","), ...leads.map((l) => cols.map((c) => esc(l[c])).join(","))].join("\r\n");
}
