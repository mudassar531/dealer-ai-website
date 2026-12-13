import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Simple window frame around product mockups. */
export function AppWindow({
  title,
  children,
  className,
  bodyClassName,
  dark = false,
}: {
  title?: string;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[20px] shadow-[0_30px_70px_-28px_rgb(7_18_36/0.45)] ring-1",
        dark ? "bg-navy-950 ring-white/10" : "bg-white ring-navy-900/10",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-3 border-b px-4 py-2.5",
          dark ? "border-white/10" : "border-navy-900/[0.07] bg-paper/70",
        )}
      >
        <div className="flex gap-1.5" aria-hidden="true">
          <span className={cn("h-2.5 w-2.5 rounded-full", dark ? "bg-white/15" : "bg-navy-900/15")} />
          <span className={cn("h-2.5 w-2.5 rounded-full", dark ? "bg-white/15" : "bg-navy-900/15")} />
          <span className={cn("h-2.5 w-2.5 rounded-full", dark ? "bg-white/15" : "bg-navy-900/15")} />
        </div>
        {title && (
          <span className={cn("truncate text-[12px] font-medium", dark ? "text-slate-400" : "text-slate-500")}>
            {title}
          </span>
        )}
        <span className={cn("ml-auto shrink-0 text-[11px]", dark ? "text-slate-500" : "text-slate-400")}>
          Sample data
        </span>
      </div>
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}

/** Animated voice waveform bars. */
export function Waveform({
  bars = 18,
  className,
  active = true,
  barClassName = "bg-brand-400",
}: {
  bars?: number;
  className?: string;
  active?: boolean;
  barClassName?: string;
}) {
  return (
    <div className={cn("flex h-8 items-center gap-[3px]", className)} aria-hidden="true">
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className={cn(
            "h-full w-[3px] origin-center rounded-full transition-transform duration-300",
            barClassName,
            active ? "animate-wave" : "scale-y-[0.2]",
          )}
          style={{ animationDelay: `${(i * 97) % 900}ms`, animationDuration: `${900 + ((i * 131) % 500)}ms` }}
        />
      ))}
    </div>
  );
}

/** Simple vector car illustration (no external images needed). */
export function CarArt({ className, color = "#13284a" }: { className?: string; color?: string }) {
  const id = color.slice(1);
  return (
    <svg viewBox="0 0 260 110" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`car-body-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.95" />
          <stop offset="1" stopColor={color} stopOpacity="0.75" />
        </linearGradient>
      </defs>
      <ellipse cx="130" cy="98" rx="118" ry="7" fill="#0f172a" opacity="0.12" />
      <path
        d="M18 74c0-8 4-13 12-15l26-6 22-19c6-5 13-8 21-8h62c9 0 17 3 24 9l20 18 27 5c8 2 12 7 12 15v9c0 3-2 5-5 5H23c-3 0-5-2-5-5z"
        fill={`url(#car-body-${id})`}
      />
      <path d="M86 36c4-4 9-6 15-6h28v22H66z" fill="#d1fae5" />
      <path d="M137 30h25c6 0 12 2 17 6l17 16h-59z" fill="#d1fae5" />
      <rect x="30" y="66" width="16" height="5" rx="2.5" fill="#fde68a" />
      <rect x="216" y="66" width="18" height="5" rx="2.5" fill="#fca5a5" />
      <circle cx="72" cy="86" r="16" fill="#0f172a" />
      <circle cx="72" cy="86" r="7" fill="#cbd5e1" />
      <circle cx="192" cy="86" r="16" fill="#0f172a" />
      <circle cx="192" cy="86" r="7" fill="#cbd5e1" />
    </svg>
  );
}

export function Pill({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold", className)}>
      {children}
    </span>
  );
}

export function Avatar({ initials, className }: { initials: string; className?: string }) {
  return (
    <span
      className={cn(
        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white",
        className,
      )}
    >
      {initials}
    </span>
  );
}
