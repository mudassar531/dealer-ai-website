/**
 * ─────────────────────────────────────────────────────────────
 *  CLIENT REVIEWS
 * ─────────────────────────────────────────────────────────────
 *  Only entries with `approved: true` appear on the live website.
 *  The "Reviews" section stays hidden until at least one is approved.
 *
 *  How to add a real review:
 *   1. Ask the client for a short quote (or send them one of the drafts
 *      below to edit), plus permission to show their name and dealership.
 *   2. Fill in name, role, dealership and location exactly as they approved.
 *   3. Set `approved: true` and push. Vercel redeploys automatically.
 *
 *  US law (FTC 16 CFR Part 465) bans fake or misattributed reviews, so
 *  only publish words a real client actually said or signed off on.
 */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  dealership: string;
  location?: string;
  rating: 1 | 2 | 3 | 4 | 5;
  /** Short tags shown under the quote, e.g. ["Voice agent", "Custom CRM"]. */
  services: string[];
  approved: boolean;
};

export const testimonials: Testimonial[] = [
  // ── DRAFTS: templates to send to clients for approval. Hidden until approved. ──
  {
    quote:
      "Very professional from start to finish. They built us a custom CRM around how our store actually sells, connected it to our website and phones, and now every lead has an owner and a next step.",
    name: "Client name",
    role: "General Manager",
    dealership: "Dealership name",
    location: "City, ST",
    rating: 5,
    services: ["Custom CRM", "Integrations"],
    approved: false,
  },
  {
    quote:
      "The AI voice agent answers our calls after hours and on busy Saturdays and books appointments straight into our calendar. Customers are surprised how natural it sounds.",
    name: "Client name",
    role: "Sales Manager",
    dealership: "Dealership name",
    location: "City, ST",
    rating: 5,
    services: ["AI voice agent"],
    approved: false,
  },
  {
    quote:
      "Our website chatbot replies to leads in seconds, even at midnight, and hands the hot ones to my BDC with all the details. Setup was quick and the team was always responsive.",
    name: "Client name",
    role: "BDC Manager",
    dealership: "Dealership name",
    location: "City, ST",
    rating: 5,
    services: ["AI chat & SMS"],
    approved: false,
  },
  {
    quote:
      "Our service phones used to ring on hold all morning. Now the AI books service appointments and sends reminders, and my advisors can focus on customers in the drive.",
    name: "Client name",
    role: "Service Director",
    dealership: "Dealership name",
    location: "City, ST",
    rating: 5,
    services: ["Service AI"],
    approved: false,
  },
  {
    quote:
      "They integrated everything: voice agent, chatbot and CRM all talk to each other. One of the most professional teams we've worked with. Five stars.",
    name: "Client name",
    role: "Dealer Principal",
    dealership: "Dealership name",
    location: "City, ST",
    rating: 5,
    services: ["Voice agent", "Chatbot", "CRM"],
    approved: false,
  },
  {
    quote:
      "We finally know which ads and lead sources actually sell cars. The reporting alone was worth it, and the follow-up automations brought old leads back in.",
    name: "Client name",
    role: "Marketing Manager",
    dealership: "Dealership name",
    location: "City, ST",
    rating: 5,
    services: ["Lead generation", "Reporting"],
    approved: false,
  },
];

export const approvedTestimonials = testimonials.filter((t) => t.approved);
