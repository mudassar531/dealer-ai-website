import { Plus } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

export function Faq({
  items,
  title = "Questions dealers ask us",
  eyebrow = "FAQ",
  className,
}: {
  items: { q: string; a: string }[];
  title?: string;
  eyebrow?: string;
  className?: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section className={cn("bg-slate-50 py-20 sm:py-28", className)}>
      <Container className="max-w-4xl">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <div className="mt-12 divide-y divide-slate-200 rounded-3xl bg-white px-6 shadow-sm ring-1 ring-slate-200 sm:px-8">
          {items.map((f) => (
            <details key={f.q} className="group py-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left">
                <span className="text-base font-semibold text-slate-900 sm:text-lg">{f.q}</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-transform duration-300 group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
                  <Plus className="h-4 w-4" />
                </span>
              </summary>
              <p className="mt-3 pr-12 text-[15px] leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
