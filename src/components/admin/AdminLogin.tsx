"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { LoaderCircle, Lock } from "lucide-react";
import { buttonClasses } from "@/components/ui/Button";

export function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    }).catch(() => null);
    setBusy(false);
    if (res?.ok) {
      setPassword("");
      router.refresh();
      return;
    }
    setError(res?.status === 401 ? "That password isn't right." : "Sign-in isn't available right now.");
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto mt-8 max-w-sm rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-200">
      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-brand-400">
        <Lock className="h-5 w-5" />
      </span>
      <h1 className="mt-5 text-2xl font-bold text-slate-900">Sign in</h1>
      <p className="mt-1 text-sm text-slate-500">Enter the admin password to see your leads.</p>
      <label htmlFor="admin-password" className="mt-6 block text-sm font-medium text-slate-700">
        Password
      </label>
      <input
        id="admin-password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="mt-1.5 h-12 w-full rounded-xl bg-slate-50 px-4 text-[15px] ring-1 ring-slate-200 focus:bg-white focus:ring-2 focus:ring-brand-500 focus:outline-none"
        required
        autoFocus
      />
      {error && (
        <p className="mt-2 text-sm text-rose-600" role="alert">
          {error}
        </p>
      )}
      <button type="submit" disabled={busy || !password} className={buttonClasses("primary", "lg", "mt-6 w-full")}>
        {busy ? <LoaderCircle className="h-5 w-5 animate-spin" /> : "Sign in"}
      </button>
    </form>
  );
}
