"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";

export const AD_VIDEO = "/media/rooftopiq-ad.mp4";
export const AD_POSTER = "/media/rooftopiq-ad-poster.jpg";

/** A phone showing the sample Reel ad. Plays only while on screen; tap to pause. */
export function PhoneVideo({ className, compact = false }: { className?: string; compact?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      userPaused.current = false;
      v.play().catch(() => {});
    } else {
      userPaused.current = true;
      v.pause();
    }
  };

  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[300px] rounded-[44px] bg-navy-950 p-2.5 shadow-[0_50px_90px_-30px_rgb(7_18_36/0.6)] ring-1 ring-white/10",
        className,
      )}
    >
      {!compact && <div className="absolute top-4 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-navy-950" aria-hidden="true" />}
      <div className={cn("relative aspect-[9/16] overflow-hidden bg-navy-900", compact ? "rounded-[24px]" : "rounded-[34px]")}>
        <video
          ref={ref}
          src={AD_VIDEO}
          poster={AD_POSTER}
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          className="h-full w-full object-cover"
          aria-label="Sample 10-second Instagram and Facebook Reel ad for a dealership: a car arrives, a test drive is booked by AI, and the car is sold"
        />
        <button
          type="button"
          onClick={toggle}
          className={cn("pop-sm absolute right-2.5 bottom-[24%] flex items-center justify-center rounded-full bg-navy-950/60 text-white backdrop-blur", compact ? "h-8 w-8" : "h-10 w-10")}
          aria-label={paused ? "Play the sample ad" : "Pause the sample ad"}
        >
          {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
        </button>
        {!compact && (
          <span className="pointer-events-none absolute top-[18%] right-3 flex items-center gap-1 rounded-full bg-navy-950/50 px-2 py-1 text-[10px] font-semibold text-white/80 backdrop-blur">
            <Volume2 className="h-3 w-3" /> Muted
          </span>
        )}
      </div>
    </div>
  );
}
