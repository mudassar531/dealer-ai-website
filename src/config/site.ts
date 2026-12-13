/**
 * ─────────────────────────────────────────────────────────────
 *  SITE SETTINGS — edit this one file to rebrand the website.
 * ─────────────────────────────────────────────────────────────
 *  Anything left as an empty string is simply hidden on the site.
 */
export const site = {
  /** Company / brand name shown in the logo, titles and copy. */
  name: "Dealvox",
  /** Short tagline used in the footer and social previews. */
  tagline: "AI agents and automation for car dealerships",
  /** One-sentence description used for SEO and link previews. */
  description:
    "AI voice agents, 24/7 chat and SMS, custom CRM integrations and lead-generation automation that turn every dealership call, click and chat into a booked appointment.",

  /** Production URL (used for SEO, sitemap and link previews). */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://dealer-ai-website.vercel.app",

  /** Public contact details. Leave blank to hide. */
  contactEmail: "writetomudassarawan@gmail.com",
  phone: "",
  /** WhatsApp number in international format (digits only, no + or spaces), e.g. "923165511188". */
  whatsapp: "923165511188",
  /** How the WhatsApp number is displayed on the site. */
  whatsappDisplay: "+92 316 5511188",
  /** Message pre-filled when someone taps the WhatsApp button. */
  whatsappMessage: "Hi! I run a dealership and I'd like to learn more about your AI agents.",
  /** Optional: a live phone number answered by your AI agent, shown on the demo page. */
  demoPhoneNumber: "",
  /** Optional: Calendly / Cal.com / HighLevel calendar link. Empty → buttons go to the contact form. */
  bookingUrl: "",
  /** City / region line shown in the footer, e.g. "Dallas, TX · Serving dealers nationwide". */
  location: "Serving dealerships across the United States",

  /** Social profiles. Leave blank to hide. */
  social: {
    linkedin: "",
    facebook: "",
    instagram: "",
    youtube: "",
  },

  /** Thin bar at the very top of every page. Set `enabled: false` to hide. */
  announcement: {
    enabled: true,
    text: "New: AI voice agents for service departments",
    linkLabel: "Hear a sample call",
    href: "/demo#voice",
  },
};

export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export const whatsappUrl = site.whatsapp
  ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`
  : "";

export const primaryCta = {
  label: "Book a free demo",
  href: site.bookingUrl || "/contact",
};
