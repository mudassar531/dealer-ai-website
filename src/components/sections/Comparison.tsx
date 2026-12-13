import { Check, X } from "lucide-react";
import { Container, SectionHeading } from "@/components/ui/Section";
import { site } from "@/config/site";
import { comparison } from "@/data/home";
import { cn } from "@/lib/utils";

function Cell({ value, highlight = false }: { value: boolean | string; highlight?: boolean }) {
  if (value === true)
    return (
      <span
        className={cn(
          "inline-flex h-7 w-7 items-center justify-center rounded-full",
          highlight ? "bg-emerald-500 text-white" : "bg-emerald-100 text-emerald-600",
        )}
        aria-label="Yes"
      >
        <Check className="h-4 w-4" strokeWidth={3} />
      </span>
    );
  if (value === false)
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-400" aria-label="No">
        <X className="h-4 w-4" strokeWidth={2.5} />
      </span>
    );
  return (
    <span className="text-sm text-slate-500">{value}</span>
  );
}

export function Comparison() {
  return (
    <section className="bg-slate-50 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Why dealers choose us"
          title="More than a chatbot. Less work than a call center."
          subtitle="Compare a done-for-you AI system with stitching together DIY software or paying for an outsourced BDC."
        />
        {/* Mobile: stacked cards */}
        <div className="mt-12 space-y-4 md:hidden">
          {comparison.map((row) => (
            <div key={row.label} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <p className="font-semibold text-slate-900">{row.label}</p>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex items-center justify-between gap-4 rounded-lg bg-brand-50/70 px-3 py-2">
                  <dt className="font-display font-bold text-brand-700">{site.name}</dt>
                  <dd>
                    <Cell value={row.us} highlight />
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 px-3">
                  <dt className="text-slate-600">DIY software</dt>
                  <dd className="text-right">
                    <Cell value={row.diy} />
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4 px-3">
                  <dt className="text-slate-600">Outsourced BDC</dt>
                  <dd className="text-right">
                    <Cell value={row.bdc} />
                  </dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        {/* Tablet & desktop: table */}
        <div className="mx-auto mt-14 hidden max-w-5xl overflow-x-auto rounded-3xl bg-white shadow-sm ring-1 ring-slate-200 md:block">
          <table className="w-full min-w-[680px] text-left">
            <thead>
              <tr className="border-b border-slate-100">
                <th scope="col" className="p-5 text-sm font-semibold text-slate-500">
                  Capability
                </th>
                <th scope="col" className="bg-brand-50/70 p-5 text-center">
                  <span className="font-display text-base font-bold text-brand-700">{site.name}</span>
                </th>
                <th scope="col" className="p-5 text-center text-sm font-semibold text-slate-700">
                  DIY software
                </th>
                <th scope="col" className="p-5 text-center text-sm font-semibold text-slate-700">
                  Outsourced BDC
                </th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.label} className="border-b border-slate-100 last:border-0">
                  <th scope="row" className="p-5 text-[15px] font-medium text-slate-800">
                    {row.label}
                  </th>
                  <td className="bg-brand-50/70 p-5 text-center">
                    <Cell value={row.us} highlight />
                  </td>
                  <td className="p-5 text-center">
                    <Cell value={row.diy} />
                  </td>
                  <td className="p-5 text-center">
                    <Cell value={row.bdc} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
