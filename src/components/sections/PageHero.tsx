import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
  className,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden bg-navy-950 text-white", className)}>
      <div className="absolute inset-0 bg-grid mask-fade-y" aria-hidden="true" />
      <div
        className="absolute top-[-30%] left-1/2 h-[600px] w-[1000px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(58_102_255/0.32),transparent)]"
        aria-hidden="true"
      />
      <Container className="relative py-16 text-center sm:py-24">
        {eyebrow && <Eyebrow tone="dark">{eyebrow}</Eyebrow>}
        <h1 className="mx-auto mt-5 max-w-4xl text-4xl leading-[1.08] font-extrabold sm:text-5xl lg:text-6xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{subtitle}</p>}
        {children}
      </Container>
    </section>
  );
}
