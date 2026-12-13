/**
 * ─────────────────────────────────────────────────────────────
 *  SITE SETTINGS — edit this one file to rebrand the website.
 * ─────────────────────────────────────────────────────────────
 *  Anything left as an empty string is simply hidden on the site.
 */
export const site = {
  /** Company / brand name shown in the logo, titles and copy. */
  name: "RooftopIQ",
  /** Short tagline used in the footer and social previews. */
  tagline: "The AI front desk for every rooftop",
  /** One-sentence description used for SEO and link previews. */
  description:
    "RooftopIQ answers every dealership call, text and chat, follows up with every lead and books appointments into your CRM, day and night. Start with a 14-day free trial and two dedicated engineers.",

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
    text: "14-day free trial, set up with you by two dedicated engineers",
    linkLabel: "Start your trial",
    href: "/contact",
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
  label: "Start 14-day free trial",
  shortLabel: "Start free trial",
  href: "/contact",
};

export const trial = {
  days: 14,
  engineers: 2,
};
