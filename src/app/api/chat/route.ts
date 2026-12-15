import { getContent } from "@/lib/content";
import { buildSystemPrompt } from "@/lib/chat-knowledge";

/**
 * AI chat for the website widget. Streams a Gemini reply back as plain text.
 *
 * Environment variables (Vercel → Project → Settings → Environment Variables):
 *   GEMINI_API_KEY   required; without it the widget is hidden and this route returns 503
 *   GEMINI_MODEL     optional; defaults to Google's always-current Flash-Lite (cheapest text model)
 */

const MODEL = process.env.GEMINI_MODEL || "gemini-flash-lite-latest";
const MAX_TURNS = 20;
const MAX_CHARS = 1500;

type Turn = { role: "user" | "assistant"; text: string };

/* Best-effort rate limit per visitor IP (per server instance). */
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 30;
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMIT;
}

function parseTurns(body: unknown): Turn[] | null {
  const raw = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(raw)) return null;
  const turns: Turn[] = [];
  for (const m of raw.slice(-MAX_TURNS)) {
    const role = (m as Turn)?.role;
    const text = typeof (m as Turn)?.text === "string" ? (m as Turn).text.trim().slice(0, MAX_CHARS) : "";
    if ((role !== "user" && role !== "assistant") || !text) continue;
    turns.push({ role, text });
  }
  // Gemini expects the conversation to start with the user and end with the user.
  while (turns.length && turns[0].role !== "user") turns.shift();
  if (!turns.length || turns[turns.length - 1].role !== "user") return null;
  return turns;
}

async function callGemini(key: string, system: string, turns: Turn[], signal: AbortSignal, thinking: boolean) {
  return fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:streamGenerateContent?alt=sse`,
    {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key },
      signal,
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: turns.map((t) => ({ role: t.role === "assistant" ? "model" : "user", parts: [{ text: t.text }] })),
        generationConfig: {
          temperature: 0.6,
          maxOutputTokens: 700,
          // Fastest, cheapest setting on current models; older models reject it, so we retry without.
          ...(thinking ? { thinkingConfig: { thinkingLevel: "minimal" } } : {}),
        },
      }),
    },
  );
}

export async function POST(request: Request) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return Response.json({ error: "not_configured" }, { status: 503 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return Response.json({ error: "rate_limited" }, { status: 429 });

  let turns: Turn[] | null;
  try {
    turns = parseTurns(await request.json());
  } catch {
    turns = null;
  }
  if (!turns) return Response.json({ error: "invalid_request" }, { status: 400 });

  const system = buildSystemPrompt(await getContent());
  const signal = AbortSignal.any([request.signal, AbortSignal.timeout(45_000)]);

  let upstream: Response;
  try {
    upstream = await callGemini(key, system, turns, signal, true);
    if (upstream.status === 400) upstream = await callGemini(key, system, turns, signal, false);
  } catch (err) {
    console.error("[chat] upstream request failed:", err);
    return Response.json({ error: "upstream_unavailable" }, { status: 502 });
  }
  if (!upstream.ok || !upstream.body) {
    console.error("[chat] upstream error:", upstream.status, (await upstream.text().catch(() => "")).slice(0, 500));
    return Response.json({ error: upstream.status === 429 ? "busy" : "upstream_error" }, { status: 502 });
  }

  // Turn Gemini's server-sent events into a plain text stream of the reply.
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";
  const stream = upstream.body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        buffer += decoder.decode(chunk, { stream: true });
        const events = buffer.split(/\r?\n\r?\n/);
        buffer = events.pop() ?? "";
        for (const event of events) {
          for (const line of event.split(/\r?\n/)) {
            if (!line.startsWith("data:")) continue;
            try {
              const data = JSON.parse(line.slice(5).trim());
              const parts: { text?: string; thought?: boolean }[] = data?.candidates?.[0]?.content?.parts ?? [];
              const text = parts
                .filter((p) => !p.thought)
                .map((p) => p.text ?? "")
                .join("");
              if (text) controller.enqueue(encoder.encode(text));
            } catch {
              /* ignore partial or keep-alive lines */
            }
          }
        }
      },
    }),
  );

  return new Response(stream, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });
}
