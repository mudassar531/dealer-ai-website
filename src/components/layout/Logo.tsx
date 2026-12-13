import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lm-g" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3a66ff" />
          <stop offset="1" stopColor="#1c38db" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#lm-g)" />
      <g stroke="#fff" strokeWidth="2.4" strokeLinecap="round">
        <path d="M8.5 13.5v5" />
        <path d="M13 10v12" />
        <path d="M17.5 12.5v7" />
      </g>
      <circle cx="23" cy="16" r="2.6" fill="#fbbf24" />
    </svg>
  );
}

export function Logo({
  tone = "dark",
  className,
  onClick,
}: {
  tone?: "dark" | "light";
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("flex items-center gap-2.5", className)}
      aria-label={`${site.name} home`}
    >
      <LogoMark className="h-8 w-8 shrink-0" />
      <span
        className={cn(
          "font-display text-xl font-extrabold tracking-tight",
          tone === "dark" ? "text-white" : "text-slate-900",
        )}
      >
        {site.name}
      </span>
    </Link>
  );
}
