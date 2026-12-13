import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { get, put } from "@vercel/blob";
import { defaultContent, sanitizeContent, type SiteContent } from "./content-schema";

export const CONTENT_TAG = "site-content";
// Production and preview deployments keep separate copies, so testing on a preview never changes the live site.
const CONTENT_PATH = `content/${process.env.VERCEL_ENV ?? "development"}/site.json`;

/**
 * The live website content. Stored as JSON in the private Vercel Blob store and cached;
 * saving from /admin expires the cache so the next visitor sees the change immediately.
 */
export async function getContent(): Promise<SiteContent> {
  "use cache";
  cacheTag(CONTENT_TAG);
  cacheLife("hours");

  if (!process.env.BLOB_READ_WRITE_TOKEN) return defaultContent;
  try {
    const res = await get(CONTENT_PATH, { access: "private", useCache: false });
    if (!res || res.statusCode !== 200) return defaultContent;
    return sanitizeContent(JSON.parse(await new Response(res.stream).text()));
  } catch (err) {
    console.error("[content] falling back to defaults:", err);
    return defaultContent;
  }
}

export async function saveContent(input: unknown): Promise<SiteContent> {
  const clean = sanitizeContent(input);
  await put(CONTENT_PATH, JSON.stringify(clean, null, 2), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
  return clean;
}

export function contentStoreConfigured() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}
