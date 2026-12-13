import type { IconName } from "@/components/ui/Icon";

export const leakPoints: { icon: IconName; time: string; title: string; body: string; fix: string }[] = [
  {
    icon: "moon",
    time: "7:42 PM · Sunday",
    title: "After-hours calls go to voicemail",
    body: "Shoppers call when they're free, which is often when your store is closed. Most never leave a message.",
    fix: "AI voice agent answers, checks the car and books Monday's test drive.",
  },
  {
    icon: "hourglass",
    time: "Lead waiting 3 h 12 min",
    title: "Internet leads wait hours for a reply",
    body: "By the time someone replies, the shopper has already heard back from two other dealers.",
    fix: "AI replies in seconds with a real answer and a booking link.",
  },
  {
    icon: "repeat",
    time: "Day 3 · no response",
    title: "Follow-up stops after a couple of tries",
    body: "Most buyers need several touches. Busy teams give up long before the customer is ready.",
    fix: "Automated, polite follow-up for weeks until they buy or opt out.",
  },
  {
    icon: "phoneOff",
    time: "On hold · 4 min 30 s",
    title: "Service lines ring on hold",
    body: "Advisors are with customers, so callers hang up and book somewhere else.",
    fix: "Service AI books the visit and texts the confirmation.",
  },
];

export const steps: { title: string; body: string; icon: IconName }[] = [
  {
    icon: "search",
    title: "Free missed-lead audit",
    body: "We mystery-shop your store by phone, web form and chat, then show you exactly where leads are slipping through.",
  },
  {
    icon: "settings",
    title: "Custom build",
    body: "We train the AI on your inventory, policies and tone, then connect your phones, CRM, calendars and website.",
  },
  {
    icon: "rocket",
    title: "Launch and train",
    body: "Your team learns how to watch, take over and hand back conversations. You approve everything before it goes live.",
  },
  {
    icon: "chart",
    title: "Optimize every month",
    body: "We review transcripts, tune answers and report appointments, shows and sales, not just conversations.",
  },
];

export const comparison: {
  label: string;
  us: true | string;
  diy: boolean | string;
  bdc: boolean | string;
}[] = [
  {
    label: "Responds to every lead in seconds, 24/7",
    us: true,
    diy: "Only when staff are online",
    bdc: "Business hours, usually",
  },
  { label: "Knows your live inventory", us: true, diy: "Manual setup", bdc: "Rarely" },
  {
    label: "Books straight into your calendar and CRM",
    us: true,
    diy: "Integrations you build yourself",
    bdc: "Often re-typed by hand",
  },
  { label: "Voice, chat, SMS and CRM in one system", us: true, diy: "Several tools to stitch together", bdc: "Phone only" },
  { label: "Done-for-you setup and monthly tuning", us: true, diy: false, bdc: "Partially" },
  { label: "Scales without adding headcount", us: true, diy: true, bdc: false },
];

export const integrationGroups: { label: string; items: string[] }[] = [
  {
    label: "Dealer CRMs (ADF/XML & API)",
    items: ["VinSolutions", "Elead", "DealerSocket", "DriveCentric", "ProMax", "AutoRaptor"],
  },
  {
    label: "CRM & marketing platforms",
    items: ["HighLevel", "HubSpot", "Salesforce", "Zoho CRM"],
  },
  {
    label: "Channels",
    items: ["Phone & SMS", "Website chat", "Facebook", "Instagram", "Google Business Profile", "Email"],
  },
  {
    label: "Calendars",
    items: ["Google Calendar", "Microsoft Outlook", "Calendly"],
  },
];

export const securityPoints: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "check",
    title: "Consent and opt-out on every text",
    body: "Consent capture, STOP handling and quiet hours are on by default for every automated message.",
  },
  {
    icon: "mic",
    title: "Clear AI and recording disclosure",
    body: "Callers are told they're speaking with a virtual assistant and that calls may be recorded.",
  },
  {
    icon: "hand",
    title: "Humans stay in control",
    body: "Finance, pricing exceptions and complaints are handed to your team. You can take over any conversation.",
  },
  {
    icon: "lock",
    title: "Least-access data handling",
    body: "We only connect the systems each workflow needs, with access you can review and revoke, built to support your FTC Safeguards Rule program.",
  },
];

export const homeFaqs: { q: string; a: string }[] = [
  {
    q: "What exactly do you set up for my dealership?",
    a: "Depending on your package: an AI voice agent for sales and service calls, AI chat and SMS for internet leads, CRM pipelines and automations (or integration with the CRM you already use), review requests, and optional inventory-based ad campaigns. We build and manage it for you.",
  },
  {
    q: "Do we have to replace our CRM or DMS?",
    a: "No. Franchise dealers usually keep their CRM and DMS. We deliver leads, transcripts and appointments into your existing systems. For independent dealers without a good CRM, we can build one for you.",
  },
  {
    q: "How long does it take to go live?",
    a: "Most stores go live within a few weeks. The biggest factor is how quickly we get access to your phone system, CRM and inventory feed, and we handle the vendor coordination for you.",
  },
  {
    q: "Will the AI say something wrong about price or financing?",
    a: "The AI only uses information you approve: your inventory feed, store policies and current specials. It doesn't negotiate or quote rates or payments unless you allow it, and it hands those conversations to your team.",
  },
  {
    q: "Is automated texting and calling compliant?",
    a: "We build in consent capture, opt-out handling, quiet hours, AI and recording disclosures, and registered business texting. We'll happily work alongside your compliance team or attorney on your specific requirements.",
  },
  {
    q: "What does it cost?",
    a: "Pricing is a one-time setup plus a monthly subscription, based on the products and number of rooftops. Book a call and we'll send a written quote after your free missed-lead audit.",
  },
];
