import { Suspense } from "react";
import { LoaderCircle } from "lucide-react";
import { adminConfigured, isAdmin } from "@/lib/admin-auth";
import { leadStoreConfigured, listLeads } from "@/lib/leads";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminDashboard } from "@/components/admin/AdminDashboard";
import { getContent } from "@/lib/content";

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center gap-2 py-24 text-slate-500">
          <LoaderCircle className="h-5 w-5 animate-spin" /> Loading…
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}

async function AdminContent() {
  // Read the session cookie first so this always renders per request.
  const authed = await isAdmin();

  if (!adminConfigured()) {
    return (
      <div className="mx-auto max-w-lg rounded-2xl bg-white p-8 ring-1 ring-slate-200">
        <h1 className="text-xl font-bold text-slate-900">Inbox not set up yet</h1>
        <p className="mt-2 text-slate-600">
          Add an <code className="rounded bg-slate-100 px-1.5 py-0.5">ADMIN_PASSWORD</code> environment variable (at
          least 8 characters) in Vercel → Project → Settings → Environment Variables, then redeploy.
        </p>
      </div>
    );
  }

  if (!authed) return <AdminLogin />;

  const [leads, content] = await Promise.all([listLeads(), getContent()]);
  return <AdminDashboard leads={leads} content={content} storeConfigured={leadStoreConfigured()} />;
}
