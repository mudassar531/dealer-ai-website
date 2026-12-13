import { put } from "@vercel/blob";

/**
 * Receives "Book a demo" / contact form submissions.
 *
 * Every lead is delivered to each destination that is configured
 * (set these as Environment Variables in Vercel → Project → Settings):
 *
 *  1. Vercel Blob (private)  BLOB_READ_WRITE_TOKEN   (added automatically when a Blob store is connected)
 *  2. Webhook                LEAD_WEBHOOK_URL         (HighLevel inbound webhook, Zapier, Make, n8n, Slack…)
 *  3. Email via Resend       RESEND_API_KEY + LEAD_NOTIFY_EMAIL (+ optional LEAD_FROM_EMAIL)
 */

const INTERESTS = new Set([
  "AI voice agent",
  "AI chat & SMS",
  "Dealer CRM",
  "Lead generation & ads",
  "Service department AI",
  "Reviews & reputation",
]);

type Lead = {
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

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const lead: Lead = {
    id: crypto.randomUUID(),
    receivedAt: new Date().toISOString(),
    name: str(body.name, 120),
    email: str(body.email, 200).toLowerCase(),
    phone: str(body.phone, 40),
    dealership: str(body.dealership, 160),
    role: str(body.role, 80),
    rooftops: str(body.rooftops, 40),
    interests: Array.isArray(body.interests)
      ? body.interests.filter((i): i is string => typeof i === "string" && INTERESTS.has(i))
      : [],
    message: str(body.message, 3000),
    source: str(body.source, 200),
  };

  const errors: Record<string, string> = {};
  if (lead.name.length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) errors.email = "Please enter a valid email.";
  if (lead.dealership.length < 2) errors.dealership = "Please enter your dealership.";
  if (Object.keys(errors).length) {
    return Response.json({ ok: false, error: "validation", fields: errors }, { status: 422 });
  }

  // Spam protection: hidden honeypot field + minimum time on page.
  // Bots get a normal-looking success response, but nothing is stored.
  const startedAt = Number(body.startedAt);
  if (str(body.website, 200) || (Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt < 2000)) {
    return Response.json({ ok: true });
  }

  const tasks: Promise<unknown>[] = [];

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const day = lead.receivedAt.slice(0, 10);
    const slug = lead.dealership.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 40) || "lead";
    tasks.push(
      put(`leads/${day}/${lead.receivedAt.slice(11, 19).replace(/:/g, "")}-${slug}-${lead.id.slice(0, 8)}.json`, JSON.stringify(lead, null, 2), {
        access: "private",
        contentType: "application/json",
        addRandomSuffix: false,
      }),
    );
  }

  if (process.env.LEAD_WEBHOOK_URL) {
    tasks.push(
      fetch(process.env.LEAD_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, interests: lead.interests.join(", ") }),
        signal: AbortSignal.timeout(8000),
      }).then((r) => {
        if (!r.ok) throw new Error(`Webhook responded ${r.status}`);
      }),
    );
  }

  if (process.env.RESEND_API_KEY && process.env.LEAD_NOTIFY_EMAIL) {
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.LEAD_FROM_EMAIL || "Website Leads <onboarding@resend.dev>",
          to: process.env.LEAD_NOTIFY_EMAIL.split(",").map((e) => e.trim()),
          reply_to: lead.email,
          subject: `New demo request: ${lead.dealership} (${lead.name})`,
          text: [
            `Name: ${lead.name}`,
            `Email: ${lead.email}`,
            `Phone: ${lead.phone || "-"}`,
            `Dealership: ${lead.dealership}`,
            `Role: ${lead.role || "-"}`,
            `Rooftops: ${lead.rooftops || "-"}`,
            `Interested in: ${lead.interests.join(", ") || "-"}`,
            `Page: ${lead.source || "-"}`,
            "",
            lead.message || "(no message)",
          ].join("\n"),
        }),
        signal: AbortSignal.timeout(8000),
      }).then((r) => {
        if (!r.ok) throw new Error(`Resend responded ${r.status}`);
      }),
    );
  }

  if (tasks.length === 0) {
    console.error("[lead] No lead destination configured. Lead details were not stored.");
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  const results = await Promise.allSettled(tasks);
  const failed = results.filter((r) => r.status === "rejected") as PromiseRejectedResult[];
  failed.forEach((f) => console.error("[lead] delivery failed:", f.reason));

  if (failed.length === results.length) {
    return Response.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
