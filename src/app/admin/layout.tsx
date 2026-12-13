import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/layout/Logo";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Lead inbox",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <header className="bg-navy-900 text-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link href="/admin" className="flex items-center gap-2.5">
            <LogoMark className="h-8 w-8" variant="emerald" />
            <span className="font-display text-lg font-bold">{site.name}</span>
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-slate-300">Lead inbox</span>
          </Link>
          <Link href="/" className="text-sm text-slate-300 hover:text-white">
            View website
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10">{children}</main>
    </div>
  );
}
