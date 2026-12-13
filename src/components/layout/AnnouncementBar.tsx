import Link from "next/link";
import { site } from "@/config/site";

export function AnnouncementBar() {
  const a = site.announcement;
  if (!a.enabled) return null;
  return (
    <div className="relative z-50 bg-brand-500 text-navy-950">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-0.5 px-4 py-2 text-center text-[13.5px] sm:text-sm">
        <span className="font-medium">{a.text}</span>
        <Link
          href={a.href}
          className="font-bold underline decoration-navy-950/30 decoration-2 underline-offset-4 transition-colors hover:decoration-navy-950"
        >
          {a.linkLabel}
        </Link>
      </div>
    </div>
  );
}
