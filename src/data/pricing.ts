/**
 * Packages shown on the Pricing page and home page.
 * Add a `price` (e.g. "$1,497") and `priceNote` (e.g. "/month per rooftop") to show a number;
 * leave `price` empty to show "Custom quote".
 */
export type Package = {
  name: string;
  forWho: string;
  price?: string;
  priceNote?: string;
  highlight?: boolean;
  cta: string;
  features: string[];
};

export const packages: Package[] = [
  {
    name: "Lead Response",
    forWho: "For independent and pre-owned dealers who want every internet lead answered.",
    cta: "Get a quote",
    features: [
      "AI website chat and SMS assistant",
      "Missed-call text-back",
      "Shared inbox with human takeover",
      "Lead pipeline and follow-up automations",
      "Automatic review requests",
      "Monthly performance report",
    ],
  },
  {
    name: "Sales + Service AI",
    forWho: "For franchise and high-volume stores that want every call and lead handled.",
    highlight: true,
    cta: "Book a demo",
    features: [
      "Everything in Lead Response",
      "AI voice agent for sales and service calls",
      "Live inventory knowledge",
      "Integration with your existing CRM",
      "Service scheduling, reminders and declined-work follow-up",
      "Weekly transcript reviews and tuning",
    ],
  },
  {
    name: "Dealer Group",
    forWho: "For multi-rooftop groups that need custom workflows and group-level reporting.",
    cta: "Talk to us",
    features: [
      "Everything in Sales + Service AI",
      "Multi-rooftop routing and reporting",
      "Custom CRM build or migration",
      "Custom DMS, scheduler and data integrations",
      "Inventory-synced ad campaigns",
      "Dedicated account manager",
    ],
  },
];

export const addOns: { name: string; body: string }[] = [
  {
    name: "Lead generation and ads management",
    body: "Inventory-synced Facebook, Instagram and Google campaigns with landing pages and offer funnels.",
  },
  {
    name: "Database reactivation campaign",
    body: "A one-time campaign to past customers and unsold leads, answered and booked by AI.",
  },
  {
    name: "Custom CRM build",
    body: "A CRM designed around your store's sales process, with data migration and team training.",
  },
];
