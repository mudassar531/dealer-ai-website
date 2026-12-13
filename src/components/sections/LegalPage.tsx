import type { ReactNode } from "react";
import { Container } from "@/components/ui/Section";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <section className="bg-navy-950 py-16 text-white sm:py-20">
        <Container className="max-w-3xl">
          <h1 className="text-4xl font-extrabold sm:text-5xl">{title}</h1>
          <p className="mt-3 text-slate-400">Last updated: {updated}</p>
        </Container>
      </section>
      <section className="bg-white py-16">
        <Container className="max-w-3xl">
          <div className="space-y-5 text-[16px] leading-relaxed text-slate-700 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-2">
            {children}
          </div>
        </Container>
      </section>
    </>
  );
}
