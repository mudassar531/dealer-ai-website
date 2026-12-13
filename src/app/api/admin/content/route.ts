import { revalidateTag } from "next/cache";
import { isAdmin } from "@/lib/admin-auth";
import { CONTENT_TAG, contentStoreConfigured, saveContent } from "@/lib/content";

/** POST: save website content from the admin editor and push it live. */
export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return Response.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  if (!contentStoreConfigured()) {
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }
  try {
    const content = await saveContent(body);
    // Expire immediately: the next visitor waits for fresh content instead of seeing the old copy.
    revalidateTag(CONTENT_TAG, { expire: 0 });
    return Response.json({ ok: true, content });
  } catch (err) {
    console.error("[content] save failed:", err);
    return Response.json({ ok: false, error: "save_failed" }, { status: 502 });
  }
}
