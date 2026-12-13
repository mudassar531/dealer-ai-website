import { integrationGroups } from "@/data/home";

export function WorksWith() {
  const items = integrationGroups.flatMap((g) => g.items);
  return (
    <section className="border-b border-navy-900/10 bg-white py-9">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 sm:px-6 lg:flex-row lg:items-center lg:gap-10 lg:px-8">
        <p className="shrink-0 text-[15px] font-medium text-slate-500 lg:w-56">
          Works with the CRM, phones and calendars you already run
        </p>
        <div className="relative min-w-0 flex-1 overflow-hidden mask-fade-x">
          <div className="flex w-max animate-marquee items-center gap-12 hover:[animation-play-state:paused]">
            {[...items, ...items].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="font-display text-xl font-semibold whitespace-nowrap text-navy-900/45 transition-colors hover:text-navy-900"
                style={{ fontVariationSettings: '"opsz" 24' }}
                aria-hidden={i >= items.length}
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
