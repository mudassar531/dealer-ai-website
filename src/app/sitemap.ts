import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { solutions } from "@/data/solutions";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/demo", "/pricing", "/about", "/contact", "/privacy", "/terms", ...solutions.map((s) => `/solutions/${s.slug}`)];
  return paths.map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p.startsWith("/solutions") ? 0.8 : 0.6,
  }));
}
