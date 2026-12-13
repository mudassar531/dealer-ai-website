"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Container } from "@/components/ui/Section";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Tilt } from "@/components/ui/Tilt";
import { PhoneVideo } from "./PhoneVideo";
import { RadiusMap } from "./RadiusMap";
import { Credentials } from "./Credentials";
import { useContent } from "@/components/content/ContentProvider";

const placements = [
  { label: "Facebook feed", x: "-left-6 top-[12%]", d: 0 },
  { label: "Instagram Reels", x: "-right-8 top-[30%]", d: 0.6 },
  { label: "Google Search", x: "-left-10 top-[56%]", d: 1.2 },
  { label: "YouTube Shorts", x: "-right-6 top-[76%]", d: 1.8 },
];

const features: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "video",
    title: "An AI video for every car",
    body: "Short vertical videos made from your inventory, like the one on the phone, ready for Reels, Stories and Shorts.",
  },
  {
    icon: "send",
    title: "Posted to your own pages",
    body: "We publish on your Facebook and Instagram on a schedule and boost the videos that perform.",
  },
  {
    icon: "search",
    title: "Google Search and vehicle ads",
    body: "Search, Performance Max and vehicle listing ads that show your real inventory to nearby shoppers.",
  },
  {
    icon: "sparkles",
    title: "Your own video studio",
    body: "Pick a car and a style, and get a ready-to-post video in minutes. Make as many as you like.",
  },
];

export function AdsSection() {
  const { credentials } = useContent();
  return (
    <section id="ads" className="relative overflow-hidden bg-paper py-20 sm:py-28">
      <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-[300px]">
          <Tilt max={8}>
            <PhoneVideo />
          </Tilt>
          {placements.map((p) => (
            <motion.span
              key={p.label}
              className={`pop-sm absolute ${p.x} hidden rounded-full bg-white px-3.5 py-2 text-[13px] font-semibold text-navy-900 shadow-[0_14px_30px_-12px_rgb(7_18_36/0.4)] ring-1 ring-navy-900/10 sm:block`}
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, delay: p.d, repeat: Infinity, ease: "easeInOut" }}
            >
              {p.label}
            </motion.span>
          ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <h2 className="text-[2rem] leading-[1.08] font-bold sm:text-[2.6rem] lg:text-[3.1rem]">
            We run your Meta and Google ads, and make the videos too
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">
            Campaigns on Facebook, Instagram and Google, aimed only at shoppers in your market. Every car gets a short
            AI-made video, posted to your own pages. And every lead the ads bring in gets answered within seconds.
          </p>

          <div className="mt-9 grid gap-5 xl:grid-cols-2">
            <RadiusMap />
            <div className="grid content-start gap-3">
              {features.map((f) => (
                <div key={f.title} className="pop flex gap-3.5 rounded-2xl bg-white p-4 ring-1 ring-navy-900/10">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-brand-400">
                    <Icon name={f.icon} className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block font-semibold text-navy-900">{f.title}</span>
                    <span className="mt-0.5 block text-[14.5px] leading-snug text-slate-600">{f.body}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          <Credentials items={credentials} className="mt-6" />

          <Link
            href="/solutions/meta-google-ads"
            className="mt-7 inline-block font-semibold text-navy-900 underline decoration-brand-500 decoration-2 underline-offset-4 hover:decoration-navy-900"
          >
            How we run dealership ads
          </Link>
        </div>
      </Container>
    </section>
  );
}
