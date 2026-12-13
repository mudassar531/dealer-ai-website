import { Quote, Star } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { getContent } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Client reviews. Renders nothing until at least one entry in
 * src/data/testimonials.ts is marked `approved: true`.
 */
export async function Testimonials({ className }: { className?: string }) {
  const content = await getContent();
  const items = content.reviews
    .filter((r) => r.approved)
    .map((r) => ({ ...r, services: r.services.split(",").map((x) => x.trim()).filter(Boolean) }));
  if (items.length === 0) return null;

  const avg = items.reduce((sum, t) => sum + t.rating, 0) / items.length;

  return (
    <section id="reviews" className={cn("bg-white py-20 sm:py-28", className)}>
      <Container>
        <SectionHeading
          title="What dealers say about working with us"
          subtitle={
            <span className="inline-flex flex-wrap items-center gap-2">
              <span className="flex" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-signal-400 text-signal-400" />
                ))}
              </span>
              <span>
                {avg.toFixed(1)} average from {items.length} client review{items.length > 1 ? "s" : ""}
              </span>
            </span>
          }
        />
        <div className="mt-14 columns-1 gap-5 md:columns-2 lg:columns-3">
          {items.map((t, i) => (
            <Reveal key={`${t.name}-${i}`} delay={(i % 3) * 0.08} className="mb-5 break-inside-avoid">
              <figure className="pop rounded-2xl bg-paper p-6">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star
                        key={s}
                        className={cn("h-4 w-4", s < t.rating ? "fill-signal-400 text-signal-400" : "text-slate-300")}
                      />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-brand-200" aria-hidden="true" />
                </div>
                <blockquote className="mt-4 text-[15px] leading-relaxed text-slate-700">“{t.quote}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900 font-display text-sm font-bold text-brand-400">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .slice(0, 2)
                      .join("")}
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-navy-900">{t.name}</span>
                    <span className="block text-[13px] text-slate-500">
                      {t.role}, {t.dealership}
                      {t.location ? `, ${t.location}` : ""}
                    </span>
                  </span>
                </figcaption>
                {t.services.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {t.services.map((s) => (
                      <span key={s} className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-brand-700 ring-1 ring-brand-100">
                        {s}
                      </span>
                    ))}
                  </div>
                )}
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
