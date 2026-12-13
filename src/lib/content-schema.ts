/**
 * Website content that can be edited live from /admin → Website content.
 * The defaults below are what the site shows until something is saved.
 * Text fields may use {days} and {engineers}; they're filled in from the trial settings.
 */
import { site } from "@/config/site";
import { homeFaqs } from "@/data/home";
import { packages } from "@/data/pricing";
import { testimonials } from "@/data/testimonials";

export type Review = {
  quote: string;
  name: string;
  role: string;
  dealership: string;
  location: string;
  rating: number;
  services: string;
  approved: boolean;
};

export type Plan = {
  name: string;
  forWho: string;
  price: string;
  priceNote: string;
  features: string[];
  highlight: boolean;
};

export type SiteContent = {
  announcement: { enabled: boolean; text: string; linkLabel: string; href: string };
  hero: { line1: string; line2: string; subhead: string };
  contact: {
    email: string;
    whatsapp: string;
    whatsappDisplay: string;
    whatsappMessage: string;
    bookingUrl: string;
    location: string;
  };
  social: { linkedin: string; facebook: string; instagram: string; youtube: string };
  trial: { days: number; engineers: number };
  credentials: { value: string; label: string }[];
  reviews: Review[];
  faqs: { q: string; a: string }[];
  pricing: { showPrices: boolean };
  plans: Plan[];
};

export const defaultContent: SiteContent = {
  announcement: {
    enabled: site.announcement.enabled,
    text: "{days}-day free trial, set up with you by {engineers} dedicated engineers",
    linkLabel: site.announcement.linkLabel,
    href: site.announcement.href,
  },
  hero: {
    line1: "Your store closes at 8.",
    line2: "Your customers don't.",
    subhead:
      "RooftopIQ answers every sales and service call, replies to every lead in seconds and books the appointment into your CRM, all night and all weekend. Try it free for {days} days with {engineers} engineers who set it up with you.",
  },
  contact: {
    email: site.contactEmail,
    whatsapp: site.whatsapp,
    whatsappDisplay: site.whatsappDisplay,
    whatsappMessage: site.whatsappMessage,
    bookingUrl: site.bookingUrl,
    location: site.location,
  },
  social: { ...site.social },
  trial: { days: 14, engineers: 2 },
  credentials: [
    { value: "5 years", label: "in the automotive industry" },
    { value: "10 years", label: "building software for clients worldwide" },
    { value: "Meta + Google", label: "large ad campaigns planned and sold, hands-on" },
  ],
  reviews: testimonials.map((t) => ({
    quote: t.quote,
    name: t.name,
    role: t.role,
    dealership: t.dealership,
    location: t.location ?? "",
    rating: t.rating,
    services: t.services.join(", "),
    approved: t.approved,
  })),
  faqs: homeFaqs,
  pricing: { showPrices: false },
  plans: packages.map((p) => ({
    name: p.name,
    forWho: p.forWho,
    price: p.price ?? "",
    priceNote: p.priceNote ?? "",
    features: p.features,
    highlight: !!p.highlight,
  })),
};

/* ── Editor schema (drives the admin form and the sanitizer) ───────────── */

export type Field =
  | { key: string; label: string; type: "text" | "textarea" | "url" | "email" | "digits"; help?: string; max?: number }
  | { key: string; label: string; type: "number"; min: number; max: number; help?: string }
  | { key: string; label: string; type: "toggle"; help?: string }
  | { key: string; label: string; type: "lines"; help?: string };

export type Section =
  | { key: keyof SiteContent; title: string; description: string; kind: "object"; fields: Field[] }
  | {
      key: keyof SiteContent;
      title: string;
      description: string;
      kind: "list";
      itemLabel: string;
      titleKey: string;
      max: number;
      fields: Field[];
      newItem: Record<string, unknown>;
    };

export const contentSchema: Section[] = [
  {
    key: "announcement",
    title: "Announcement bar",
    description: "The thin green bar at the very top of every page.",
    kind: "object",
    fields: [
      { key: "enabled", label: "Show the bar", type: "toggle" },
      { key: "text", label: "Text", type: "text", help: "You can use {days} and {engineers}." },
      { key: "linkLabel", label: "Link text", type: "text" },
      { key: "href", label: "Link goes to", type: "url", help: "A page like /contact, or a full https:// link." },
    ],
  },
  {
    key: "hero",
    title: "Home page headline",
    description: "The first thing visitors read.",
    kind: "object",
    fields: [
      { key: "line1", label: "Headline, first line", type: "text", max: 60 },
      { key: "line2", label: "Headline, second line", type: "text", max: 60 },
      { key: "subhead", label: "Paragraph under the headline", type: "textarea", help: "You can use {days} and {engineers}." },
    ],
  },
  {
    key: "trial",
    title: "Free trial",
    description: "Used everywhere the trial is mentioned: buttons, the trial sticker, the timeline and FAQs.",
    kind: "object",
    fields: [
      { key: "days", label: "Trial length (days)", type: "number", min: 1, max: 90 },
      { key: "engineers", label: "Engineers assigned to each store", type: "number", min: 1, max: 10 },
    ],
  },
  {
    key: "contact",
    title: "Contact details",
    description: "Shown in the header, footer, contact page and forms. Leave a field empty to hide it.",
    kind: "object",
    fields: [
      { key: "email", label: "Email", type: "email" },
      { key: "whatsapp", label: "WhatsApp number", type: "digits", help: "Country code and number, digits only, e.g. 923165511188." },
      { key: "whatsappDisplay", label: "WhatsApp number as shown", type: "text", help: "e.g. +92 316 5511188" },
      { key: "whatsappMessage", label: "WhatsApp pre-filled message", type: "text", max: 200 },
      { key: "bookingUrl", label: "Booking link (optional)", type: "url", help: "Calendly or similar. Shown after someone submits the form." },
      { key: "location", label: "Location line", type: "text" },
    ],
  },
  {
    key: "social",
    title: "Social profiles",
    description: "Icons appear in the footer for the profiles you fill in.",
    kind: "object",
    fields: [
      { key: "linkedin", label: "LinkedIn", type: "url" },
      { key: "facebook", label: "Facebook", type: "url" },
      { key: "instagram", label: "Instagram", type: "url" },
      { key: "youtube", label: "YouTube", type: "url" },
    ],
  },
  {
    key: "credentials",
    title: "Experience",
    description: "The experience figures on the home page, ads page and About page.",
    kind: "list",
    itemLabel: "figure",
    titleKey: "value",
    max: 4,
    fields: [
      { key: "value", label: "Big figure", type: "text", max: 20 },
      { key: "label", label: "What it means", type: "text", max: 80 },
    ],
    newItem: { value: "", label: "" },
  },
  {
    key: "reviews",
    title: "Client reviews",
    description: "Only reviews marked “Show on website” appear. Publish only real words a client said or approved.",
    kind: "list",
    itemLabel: "review",
    titleKey: "name",
    max: 30,
    fields: [
      { key: "approved", label: "Show on website", type: "toggle", help: "Only switch on with the client's permission." },
      { key: "quote", label: "What they said", type: "textarea" },
      { key: "name", label: "Name", type: "text" },
      { key: "role", label: "Role", type: "text" },
      { key: "dealership", label: "Dealership", type: "text" },
      { key: "location", label: "City, state", type: "text" },
      { key: "rating", label: "Stars (1–5)", type: "number", min: 1, max: 5 },
      { key: "services", label: "Services, comma separated", type: "text", help: "e.g. AI voice agent, Custom CRM" },
    ],
    newItem: { approved: false, quote: "", name: "", role: "", dealership: "", location: "", rating: 5, services: "" },
  },
  {
    key: "faqs",
    title: "Home page questions",
    description: "The FAQ near the bottom of the home page.",
    kind: "list",
    itemLabel: "question",
    titleKey: "q",
    max: 20,
    fields: [
      { key: "q", label: "Question", type: "text", max: 160 },
      { key: "a", label: "Answer", type: "textarea", help: "You can use {days} and {engineers}." },
    ],
    newItem: { q: "", a: "" },
  },
  {
    key: "pricing",
    title: "Pricing",
    description: "While prices are hidden, plans show “Price coming soon”.",
    kind: "object",
    fields: [{ key: "showPrices", label: "Show prices on the website", type: "toggle" }],
  },
  {
    key: "plans",
    title: "Plans",
    description: "The plans on the Free trial & pricing page.",
    kind: "list",
    itemLabel: "plan",
    titleKey: "name",
    max: 4,
    fields: [
      { key: "name", label: "Plan name", type: "text", max: 40 },
      { key: "forWho", label: "Who it's for", type: "text", max: 160 },
      { key: "price", label: "Price", type: "text", max: 30, help: "e.g. $1,497. Shown only when prices are switched on." },
      { key: "priceNote", label: "Price note", type: "text", max: 40, help: "e.g. /month per rooftop" },
      { key: "features", label: "Features, one per line", type: "lines" },
      { key: "highlight", label: "Highlight as most popular", type: "toggle" },
    ],
    newItem: { name: "", forWho: "", price: "", priceNote: "", features: [], highlight: false },
  },
];

/* ── Sanitizing ─────────────────────────────────────────────────────────── */

const SAFE_URL = /^(https?:\/\/[^\s<>"]+|\/[^\s<>"]*|mailto:[^\s<>"]+|#[\w-]*)$/i;

function cleanField(f: Field, raw: unknown, fallback: unknown): unknown {
  switch (f.type) {
    case "toggle":
      return typeof raw === "boolean" ? raw : Boolean(fallback);
    case "number": {
      const n = typeof raw === "number" ? raw : Number(raw);
      if (!Number.isFinite(n)) return fallback;
      return Math.min(f.max, Math.max(f.min, Math.round(n)));
    }
    case "lines": {
      const arr = Array.isArray(raw) ? raw : typeof raw === "string" ? raw.split("\n") : (fallback as string[]) ?? [];
      return arr
        .filter((x): x is string => typeof x === "string")
        .map((x) => x.trim().slice(0, 200))
        .filter(Boolean)
        .slice(0, 12);
    }
    default: {
      if (typeof raw !== "string") return typeof fallback === "string" ? fallback : "";
      const max = "max" in f && f.max ? f.max : f.type === "textarea" ? 1500 : 300;
      let v = raw.trim().slice(0, max);
      if (f.type === "url" && v && !SAFE_URL.test(v)) v = "";
      if (f.type === "email" && v && !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(v)) v = "";
      if (f.type === "digits") v = v.replace(/\D/g, "").slice(0, 15);
      return v;
    }
  }
}

function cleanObject(fields: Field[], raw: unknown, fallback: Record<string, unknown>) {
  const src = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const out: Record<string, unknown> = {};
  for (const f of fields) out[f.key] = cleanField(f, src[f.key], fallback?.[f.key]);
  return out;
}

/** Keeps only known fields, coerces types, trims lengths and drops unsafe links. */
export function sanitizeContent(input: unknown): SiteContent {
  const src = input && typeof input === "object" ? (input as Record<string, unknown>) : {};
  const out: Record<string, unknown> = {};
  for (const section of contentSchema) {
    const fallback = defaultContent[section.key] as unknown;
    if (section.kind === "object") {
      out[section.key] = cleanObject(section.fields, src[section.key], fallback as Record<string, unknown>);
    } else {
      const list = Array.isArray(src[section.key]) ? (src[section.key] as unknown[]) : (fallback as unknown[]);
      out[section.key] = list
        .slice(0, section.max)
        .map((item) => cleanObject(section.fields, item, section.newItem))
        .filter((item) => Object.values(item).some((v) => (Array.isArray(v) ? v.length : typeof v === "string" ? v : false)));
    }
  }
  return out as SiteContent;
}

/** Fills {days} and {engineers} in editable text. */
export function fill(text: string, c: Pick<SiteContent, "trial">) {
  return text.replace(/\{days\}/g, String(c.trial.days)).replace(/\{engineers\}/g, String(c.trial.engineers));
}

export function whatsappLink(c: Pick<SiteContent, "contact">) {
  return c.contact.whatsapp
    ? `https://wa.me/${c.contact.whatsapp}?text=${encodeURIComponent(c.contact.whatsappMessage)}`
    : "";
}

export function ctaLabels(c: Pick<SiteContent, "trial">) {
  return { label: `Start ${c.trial.days}-day free trial`, shortLabel: "Start free trial", href: "/contact" };
}
