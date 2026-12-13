import { Container, SectionHeading } from "@/components/ui/Section";
import { Icon } from "@/components/ui/Icon";
import { securityPoints } from "@/data/home";

export function Security() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <Container className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <SectionHeading
            align="left"
            eyebrow="Responsible AI"
            title="Built for how dealerships actually operate"
            subtitle="Automated calls and texts touch your customers and your reputation. Guardrails are part of the setup, not an afterthought."
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {securityPoints.map((p) => (
            <div key={p.title} className="rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200/80">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-950 text-white">
                <Icon name={p.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-bold text-slate-900">{p.title}</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-slate-600">{p.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
