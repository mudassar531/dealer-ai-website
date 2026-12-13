import { cn } from "@/lib/utils";
import { CountUp } from "@/components/ui/CountUp";

export function Credentials({
  items,
  tone = "light",
  className,
}: {
  items: { value: string; label: string }[];
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <dl className={cn("grid gap-px overflow-hidden rounded-[20px] sm:grid-cols-3", dark ? "bg-white/10" : "bg-navy-900/10", className)}>
      {items.map((c) => (
        <div key={c.label} className={cn("pop px-5 py-5", dark ? "bg-navy-900" : "bg-white")}>
          <dt className="sr-only">{c.label}</dt>
          <dd
            className={cn("font-display text-[26px] leading-tight font-bold whitespace-nowrap", dark ? "text-brand-400" : "text-navy-900")}
            style={{ fontVariationSettings: '"opsz" 48' }}
          >
            <CountUp text={c.value} />
          </dd>
          <dd className={cn("mt-1 text-[14.5px] leading-snug", dark ? "text-slate-300" : "text-slate-600")}>{c.label}</dd>
        </div>
      ))}
    </dl>
  );
}
