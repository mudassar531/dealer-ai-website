import Link from "next/link";
import { fill, type SiteContent } from "@/lib/content-schema";
import { isExternal } from "@/lib/utils";

export function AnnouncementBar({ content }: { content: SiteContent }) {
  const a = content.announcement;
  if (!a.enabled || !a.text) return null;
  const linkClass =
    "font-bold underline decoration-navy-950/30 decoration-2 underline-offset-4 transition-colors hover:decoration-navy-950";
  return (
    <div className="relative z-50 bg-brand-500 text-navy-950">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-0.5 px-4 py-2 text-center text-[13.5px] sm:text-sm">
        <span className="font-medium">{fill(a.text, content)}</span>
        {a.linkLabel && a.href && (
          isExternal(a.href) ? (
            <a href={a.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {a.linkLabel}
            </a>
          ) : (
            <Link href={a.href} className={linkClass}>
              {a.linkLabel}
            </Link>
          )
        )}
      </div>
    </div>
  );
}
