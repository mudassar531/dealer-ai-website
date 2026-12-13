import { isAdmin } from "@/lib/admin-auth";
import { deleteLead, leadsToCsv, listLeads } from "@/lib/leads";

/** GET: download all leads as CSV. */
export async function GET() {
  if (!(await isAdmin())) {
    return Response.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  const leads = await listLeads(5000);
  const csv = "﻿" + leadsToCsv(leads); // BOM so Excel opens UTF-8 correctly
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="leads.csv"`,
      "Cache-Control": "no-store",
    },
  });
}

/** DELETE: remove one lead. Body: { pathname } */
export async function DELETE(request: Request) {
  if (!(await isAdmin())) {
    return Response.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  const body = await request.json().catch(() => ({}));
  const pathname = typeof body?.pathname === "string" ? body.pathname : "";
  try {
    await deleteLead(pathname);
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, error: "delete_failed" }, { status: 400 });
  }
}
