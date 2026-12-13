import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

const ROOF = "M11 25 24 13.5 37 25";
const SPARKLE = "M24 23.5c.7 3.6 1.9 4.8 5.5 5.5-3.6.7-4.8 1.9-5.5 5.5-.7-3.6-1.9-4.8-5.5-5.5 3.6-.7 4.8-1.9 5.5-5.5Z";

/**
 * RooftopIQ mark: a dealership roofline with an AI sparkle beneath it.
 * `variant="emerald"` is for dark backgrounds, `"navy"` for light ones.
 */
export function LogoMark({ className, variant = "navy" }: { className?: string; variant?: "navy" | "emerald" }) {
  const emerald = variant === "emerald";
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="13" fill={emerald ? "#10b981" : "#0c1b33"} />
      <path
        d={ROOF}
        fill="none"
        stroke={emerald ? "#06281d" : "#ffffff"}
        strokeWidth="3.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={SPARKLE}
        fill={emerald ? "#ffffff" : "#10b981"}
        className="origin-[24px_29px] transition-transform duration-500 ease-out group-hover:scale-125 group-hover:rotate-90"
      />
    </svg>
  );
}

export function Logo({
  tone = "dark",
  className,
  onClick,
}: {
  /** "dark" = placed on a dark background */
  tone?: "dark" | "light";
  className?: string;
  onClick?: () => void;
}) {
  const onDark = tone === "dark";
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("group flex items-center gap-2.5", className)}
      aria-label={`${site.name} home`}
    >
      <LogoMark className="h-8 w-8 shrink-0" variant={onDark ? "emerald" : "navy"} />
      <span
        className={cn("font-display text-[21px] font-bold tracking-tight", onDark ? "text-white" : "text-navy-900")}
        style={{ fontVariationSettings: '"opsz" 32' }}
      >
        Rooftop<span className={onDark ? "text-brand-400" : "text-brand-600"}>IQ</span>
      </span>
    </Link>
  );
}
