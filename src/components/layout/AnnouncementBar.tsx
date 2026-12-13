import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/config/site";

export function AnnouncementBar() {
  const a = site.announcement;
  if (!a.enabled) return null;
  return (
    <div className="relative z-50 bg-gradient-to-r from-brand-700 via-brand-600 to-indigo-600 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2 text-center text-[13px] sm:text-sm">
        <span className="hidden rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-bold tracking-wider uppercase sm:inline">
          New
        </span>
        <span className="font-medium">{a.text.replace(/^New:\s*/i, "")}</span>
        <Link href={a.href} className="inline-flex items-center gap-1 font-semibold underline-offset-4 hover:underline">
          {a.linkLabel} <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
