"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const RADII = [10, 25, 50] as const;
const SCALE: Record<(typeof RADII)[number], number> = { 10: 44, 25: 82, 50: 128 }; // px on the map

// Fixed "shopper" dots scattered around the store (deterministic, so server and browser match).
const SHOPPERS = Array.from({ length: 46 }, (_, i) => {
  const a = (i * 137.508 * Math.PI) / 180;
  const r = 20 + ((i * 53) % 140);
  return { x: 160 + Math.cos(a) * r, y: 150 + Math.sin(a) * r * 0.85, r };
});

/** Pick a radius and watch which nearby shoppers the campaign reaches. */
export function RadiusMap({ className }: { className?: string }) {
  const [radius, setRadius] = useState<(typeof RADII)[number]>(25);
  const px = SCALE[radius];
  const reached = SHOPPERS.filter((s) => Math.hypot(s.x - 160, (s.y - 150) / 0.85) <= px).length;

  return (
    <div className={cn("overflow-hidden rounded-[22px] bg-navy-900 text-white ring-1 ring-white/10", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5">
        <p className="text-[15px] font-semibold">Ads shown within</p>
        <div role="radiogroup" aria-label="Campaign radius" className="flex rounded-full bg-white/10 p-1">
          {RADII.map((r) => (
            <button
              key={r}
              type="button"
              role="radio"
              aria-checked={radius === r}
              onClick={() => setRadius(r)}
              className={cn(
                "relative rounded-full px-3 py-1 text-sm font-semibold transition-colors",
                radius === r ? "text-navy-950" : "text-slate-300 hover:text-white",
              )}
            >
              {radius === r && (
                <motion.span
                  layoutId="radius-pill"
                  className="absolute inset-0 -z-0 rounded-full bg-brand-500"
                  transition={{ type: "spring", stiffness: 500, damping: 36 }}
                />
              )}
              <span className="relative">{r} mi</span>
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 320 300" className="mt-2 block w-full" role="img" aria-label={`Map: ads reach shoppers within ${radius} miles of the dealership`}>
        {/* street grid */}
        <g stroke="white" strokeOpacity="0.06" strokeWidth="1">
          {Array.from({ length: 12 }).map((_, i) => (
            <path key={`v${i}`} d={`M${i * 28 + 6} 0V300`} />
          ))}
          {Array.from({ length: 11 }).map((_, i) => (
            <path key={`h${i}`} d={`M0 ${i * 28 + 10}H320`} />
          ))}
        </g>
        <path d="M0 210 Q90 170 160 150 T320 90" fill="none" stroke="white" strokeOpacity="0.14" strokeWidth="6" />
        <path d="M60 0 Q120 120 160 150 T230 300" fill="none" stroke="white" strokeOpacity="0.1" strokeWidth="4" />

        <motion.ellipse
          cx="160"
          cy="150"
          initial={false}
          animate={{ rx: px, ry: px * 0.85 }}
          transition={{ type: "spring", stiffness: 140, damping: 18 }}
          fill="#10b981"
          fillOpacity="0.12"
          stroke="#34d399"
          strokeWidth="2"
          strokeDasharray="6 6"
        />
        {SHOPPERS.map((s, i) => {
          const inside = Math.hypot(s.x - 160, (s.y - 150) / 0.85) <= px;
          return (
            <motion.circle
              key={i}
              cx={s.x}
              cy={s.y}
              initial={false}
              animate={{ r: inside ? 3.6 : 2.4, fillOpacity: inside ? 1 : 0.25 }}
              transition={{ duration: 0.3, delay: inside ? (s.r / 140) * 0.25 : 0 }}
              fill={inside ? "#6ee7b7" : "#ffffff"}
            />
          );
        })}
        {/* the dealership */}
        <g transform="translate(160 150)">
          <circle r="22" fill="#10b981" fillOpacity="0.25">
            <animate attributeName="r" values="16;30;16" dur="2.4s" repeatCount="indefinite" />
            <animate attributeName="fill-opacity" values="0.35;0;0.35" dur="2.4s" repeatCount="indefinite" />
          </circle>
          <rect x="-15" y="-15" width="30" height="30" rx="8" fill="#10b981" />
          <path d="M-8 2 0 -6 8 2" fill="none" stroke="#06281d" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M0 0.8c.4 2 1 2.6 3 3-2 .4-2.6 1-3 3-.4-2-1-2.6-3-3 2-.4 2.6-1 3-3Z" fill="#fff" />
        </g>
      </svg>
      <p className="border-t border-white/10 px-5 py-3.5 text-[13.5px] text-slate-300">
        <span className="font-semibold text-brand-300">{reached} of {SHOPPERS.length}</span> nearby shoppers on this sample map
        are in range, so your budget stays inside your market.
      </p>
    </div>
  );
}
