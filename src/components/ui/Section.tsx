import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-8", className)}>{children}</div>;
}

/**
 * Section title. Left-aligned by default with the supporting line beside it on wide screens,
 * so sections read like a document rather than a stack of centered banners.
 */
export function SectionHeading({
  title,
  subtitle,
  align = "split",
  tone = "light",
  className,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "split" | "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        align === "split" && "grid gap-5 lg:grid-cols-12 lg:items-end",
        align === "center" && "mx-auto max-w-3xl text-center",
        align === "left" && "max-w-2xl",
        className,
      )}
    >
      <h2
        className={cn(
          "text-[2rem] leading-[1.08] font-bold sm:text-[2.6rem] lg:text-[3.1rem]",
          align === "split" && "lg:col-span-7",
          dark ? "text-white" : "text-navy-900",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "text-lg leading-relaxed text-pretty",
            align === "split" ? "max-w-xl lg:col-span-5 lg:pb-1.5" : "mt-4",
            dark ? "text-slate-300" : "text-slate-600",
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
