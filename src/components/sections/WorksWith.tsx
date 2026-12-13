import { integrationGroups } from "@/data/home";

export function WorksWith() {
  const items = integrationGroups.flatMap((g) => g.items);
  return (
    <section className="border-b border-slate-100 bg-white py-10">
      <p className="text-center text-sm font-semibold tracking-wide text-slate-500">
        Connects with the CRM, channels and calendars your store already uses
      </p>
      <div className="relative mt-6 overflow-hidden mask-fade-x">
        <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
          {[...items, ...items].map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="rounded-full bg-slate-50 px-5 py-2.5 text-[15px] font-semibold whitespace-nowrap text-slate-500 ring-1 ring-slate-200/80"
              aria-hidden={i >= items.length}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
