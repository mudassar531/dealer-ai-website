import { getContent } from "@/lib/content";
import { buildSystemPrompt } from "@/lib/chat-knowledge";
import { CHAT_FAIL, CHAT_RESET } from "@/lib/chat-protocol";

/**
 * AI chat for the website widget. Streams a Gemini reply back as plain text.
 *
 * Environment variables (Vercel → Project → Settings → Environment Variables):
 *   GEMINI_API_KEY   required; without it the widget is hidden and this route returns 503
 *   GEMINI_MODEL     optional; defaults to Gemini 3.1 Flash-Lite (cheap and stable)
 *
 * Google sometimes answers "503 model is experiencing high demand", even halfway through a reply.
 * When that happens we try the next model in MODELS. If part of a reply was already sent, a
 * CHAT_RESET marker tells the widget to clear it before the new reply streams in.
 */

const MODELS = [
  ...new Set([process.env.GEMINI_MODEL || "gemini-3.1-flash-lite", "gemini-flash-lite-latest", "gemini-3.1-flash-lite"]),
];
const MAX_ATTEMPTS = 3;
const MAX_TURNS = 20;
const MAX_CHARS = 1500;
const RETRYABLE = new Set([429, 500, 502, 503, 504]);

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

async function callGemini(key: string, model: string, system: string, turns: Turn[], signal: AbortSignal, thinking: boolean) {
  return fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`,
    {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key },
      signal,
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: turns.map((t) => ({ role: t.role === "assistant" ? "model" : "user", parts: [{ text: t.text }] })),
        generationConfig: {
          temperature: 0.6,
          maxOutputTokens: 1024,
          // Fastest, cheapest setting on Flash-Lite; models that reject it are retried without.
          ...(thinking ? { thinkingConfig: { thinkingLevel: "minimal" } } : {}),
        },
      }),
    },
  );
}

/** Opens a stream on one model, retrying once without the thinking setting if the model rejects it. */
async function open(key: string, model: string, system: string, turns: Turn[], signal: AbortSignal) {
  let res = await callGemini(key, model, system, turns, signal, true);
  if (res.status === 400) {
    const detail = await res.text().catch(() => "");
    if (!/thinking/i.test(detail)) return { res: null, status: 400, detail };
    res = await callGemini(key, model, system, turns, signal, false);
  }
  if (!res.ok || !res.body) return { res: null, status: res.status, detail: await res.text().catch(() => "") };
  return { res, status: res.status, detail: "" };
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
  const conversation = turns;

  const system = buildSystemPrompt(await getContent());
  const signal = AbortSignal.any([request.signal, AbortSignal.timeout(55_000)]);
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let sentAny = false;
      for (let attempt = 0; attempt < MAX_ATTEMPTS && !signal.aborted; attempt++) {
        const model = MODELS[attempt % MODELS.length];
        let sentThisAttempt = false;
        let finished = false;
        try {
          const { res, status, detail } = await open(key, model, system, conversation, signal);
          if (!res) {
            console.error(`[chat] ${model} returned ${status}:`, detail.slice(0, 300));
            if (!RETRYABLE.has(status)) break;
            await new Promise((r) => setTimeout(r, 250 * (attempt + 1)));
            continue;
          }

          // Read Gemini's server-sent events and pass the reply text through.
          const reader = res.body!.getReader();
          const decoder = new TextDecoder();
          let buffer = "";
          const handle = (event: string) => {
            for (const line of event.split(/\r?\n/)) {
              if (!line.startsWith("data:")) continue;
              let data;
              try {
                data = JSON.parse(line.slice(5).trim());
              } catch {
                continue;
              }
              if (data?.error) throw new Error(`stream error ${data.error.code}: ${data.error.message}`);
              const candidate = data?.candidates?.[0];
              const parts: { text?: string; thought?: boolean }[] = candidate?.content?.parts ?? [];
              const text = parts
                .filter((p) => !p.thought)
                .map((p) => p.text ?? "")
                .join("");
              if (text) {
                if (sentAny && !sentThisAttempt) controller.enqueue(encoder.encode(CHAT_RESET));
                controller.enqueue(encoder.encode(text));
                sentAny = sentThisAttempt = true;
              }
              if (candidate?.finishReason) finished = true;
            }
          };
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const events = buffer.split(/\r?\n\r?\n/);
            buffer = events.pop() ?? "";
            events.forEach(handle);
          }
          if (buffer.trim()) handle(buffer);
          if (finished && sentThisAttempt) {
            controller.close();
            return;
          }
          console.error(`[chat] ${model} stream ended without a finished reply`);
        } catch (err) {
          if (signal.aborted) break;
          console.error(`[chat] ${model} attempt ${attempt + 1} failed:`, (err as Error).message);
        }
        await new Promise((r) => setTimeout(r, 250 * (attempt + 1)));
      }
      // Every attempt failed: tell the widget so it can show the error and a retry.
      try {
        controller.enqueue(encoder.encode(CHAT_FAIL));
        controller.close();
      } catch {
        /* client already gone */
      }
    },
  });

  return new Response(stream, {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });
}
