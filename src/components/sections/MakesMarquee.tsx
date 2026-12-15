import { brands, type Brand } from "@/data/brands";
import { cn } from "@/lib/utils";

function BrandItem({ brand, hidden }: { brand: Brand; hidden: boolean }) {
  return (
    <span
      className="group flex shrink-0 items-center gap-3 text-white/55 transition-colors duration-300 hover:text-white"
      aria-hidden={hidden || undefined}
    >
      {brand.path && (
        <svg
          viewBox="0 0 24 24"
          className={cn("fill-current", brand.wordmark ? "h-11 w-11 sm:h-12 sm:w-12" : "h-8 w-8 sm:h-9 sm:w-9")}
          aria-hidden="true"
        >
          <path d={brand.path} />
        </svg>
      )}
      <span
        className={cn(
          "font-display font-semibold tracking-tight whitespace-nowrap",
          brand.wordmark && "sr-only",
          brand.path ? "text-lg" : "text-[1.35rem] tracking-[0.08em] uppercase",
        )}
        style={{ fontVariationSettings: '"opsz" 24' }}
      >
        {brand.name}
      </span>
    </span>
  );
}

function Row({ items, reverse }: { items: Brand[]; reverse?: boolean }) {
  return (
    <div className="relative overflow-hidden mask-fade-x">
      <div
        className={cn(
          "flex w-max items-center gap-14 py-3 hover:[animation-play-state:paused] sm:gap-16",
          reverse ? "animate-marquee-reverse" : "animate-marquee-slow",
        )}
      >
        {[...items, ...items].map((b, i) => (
          <BrandItem key={`${b.name}-${i}`} brand={b} hidden={i >= items.length} />
        ))}
      </div>
    </div>
  );
}

/**
 * Two rows of vehicle makes drifting in opposite directions, directly under the hero.
 * Names the makes our dealership clients sell; it does not claim any carmaker is a client.
 */
export function MakesMarquee() {
  const half = Math.ceil(brands.length / 2);
  return (
    <section aria-labelledby="makes-heading" className="relative border-t border-white/5 bg-navy-950 py-12 text-white sm:py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-2 text-center">
          <p id="makes-heading" className="font-display text-lg font-semibold text-white sm:text-xl">
            Built for franchise and independent dealers of every make
          </p>
          <p className="text-[14px] text-slate-400">
            From Toyota and Changan stores to BMW rooftops, one AI front desk for sales and service.
          </p>
        </div>
      </div>
      <div className="mt-8 space-y-4">
        <Row items={brands.slice(0, half)} />
        <Row items={brands.slice(half)} reverse />
      </div>
      <p className="mx-auto mt-7 max-w-7xl px-5 text-center text-[11.5px] text-slate-500 sm:px-6 lg:px-8">
        Brand names and logos are trademarks of their owners, shown to name the makes dealerships sell. No endorsement is implied.
      </p>
    </section>
  );
}
