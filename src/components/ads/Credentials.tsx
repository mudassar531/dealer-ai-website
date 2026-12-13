import { cn } from "@/lib/utils";

/** Experience the team brings. Edit here if the numbers change. */
export const credentials = [
  { value: "5 years", label: "in the automotive industry" },
  { value: "10 years", label: "building software for clients worldwide" },
  { value: "Meta + Google", label: "large ad campaigns planned and sold, hands-on" },
];

export function Credentials({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }) {
  const dark = tone === "dark";
  return (
    <dl className={cn("grid gap-px overflow-hidden rounded-[20px] sm:grid-cols-3", dark ? "bg-white/10" : "bg-navy-900/10", className)}>
      {credentials.map((c) => (
        <div key={c.label} className={cn("pop px-5 py-5", dark ? "bg-navy-900" : "bg-white")}>
          <dt className="sr-only">{c.label}</dt>
          <dd
            className={cn("font-display text-[26px] leading-tight font-bold whitespace-nowrap", dark ? "text-brand-400" : "text-navy-900")}
            style={{ fontVariationSettings: '"opsz" 48' }}
          >
            {c.value}
          </dd>
          <dd className={cn("mt-1 text-[14.5px] leading-snug", dark ? "text-slate-300" : "text-slate-600")}>{c.label}</dd>
        </div>
      ))}
    </dl>
  );
}
