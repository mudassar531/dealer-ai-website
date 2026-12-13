import type { IconName } from "@/components/ui/Icon";

export const steps: { when: string; title: string; body: string; icon: IconName }[] = [
  {
    when: "Day 1",
    icon: "users",
    title: "Meet your two engineers",
    body: "A kickoff call with the engineers assigned to your store. We mystery-shop your phones, forms and chat first, so we start from real numbers.",
  },
  {
    when: "Days 2–5",
    icon: "plug",
    title: "We connect everything",
    body: "Phones, CRM, inventory feed, calendars and website. You approve every script, price rule and hand-off before anything goes live.",
  },
  {
    when: "Day 6",
    icon: "rocket",
    title: "The AI starts answering",
    body: "Calls, texts and chats get answered around the clock. Your team can watch any conversation and take over with one tap.",
  },
  {
    when: "Days 7–14",
    icon: "chart",
    title: "Tune it and read the results",
    body: "Your engineers review transcripts every day, close gaps, and show you appointments booked, shown and sold.",
  },
];

/**
 * "Replace your stack" table. Tool names describe what dealers commonly use today;
 * they're trademarks of their owners and are listed for comparison only.
 * mode "built-in": RooftopIQ includes this capability. "plugs-in": RooftopIQ connects to it.
 */
export const stack: {
  job: string;
  tools: string[];
  withUs: string;
  mode: "built-in" | "plugs-in";
}[] = [
  {
    job: "Two-way texting, sales and service",
    tools: ["Podium", "Kenect"],
    withUs: "Shared text inbox with AI replies and one-tap human takeover",
    mode: "built-in",
  },
  {
    job: "BDC follow-up campaigns",
    tools: ["CRM campaign tools", "CarNow ReConnect"],
    withUs: "Multi-week text and email follow-up that stops the moment they reply",
    mode: "built-in",
  },
  {
    job: "Website chat",
    tools: ["Gubagoo", "ActivEngage", "CarNow"],
    withUs: "AI chat that answers from live inventory and books the visit",
    mode: "built-in",
  },
  {
    job: "After-hours and overflow calls",
    tools: ["Outsourced BDC", "Answering service"],
    withUs: "AI voice agent on your sales and service lines, 24/7",
    mode: "built-in",
  },
  {
    job: "AI receptionist or AI BDC",
    tools: ["Impel", "Toma"],
    withUs: "Included, and tuned every week by your engineers",
    mode: "built-in",
  },
  {
    job: "Call recording and summaries",
    tools: ["Car Wars", "CallRevu"],
    withUs: "Every AI call recorded, transcribed and summarized in the customer record",
    mode: "built-in",
  },
  {
    job: "Reviews and reputation",
    tools: ["Birdeye", "Reputation", "Podium"],
    withUs: "Review requests after every sale and repair order, with drafted replies",
    mode: "built-in",
  },
  {
    job: "Calendars, forms and email blasts",
    tools: ["Calendly", "Mailchimp", "Zapier"],
    withUs: "Booking calendars, forms, email and automations in the same system",
    mode: "built-in",
  },
  {
    job: "Ad agency and video production",
    tools: ["Local ad agency", "Video production"],
    withUs: "Local Meta and Google campaigns, with AI-made videos of your inventory",
    mode: "built-in",
  },
  {
    job: "Service scheduling",
    tools: ["Xtime", "myKaarma"],
    withUs: "Keep your scheduler. Appointments book straight into it",
    mode: "plugs-in",
  },
  {
    job: "Dealer CRM and DMS",
    tools: ["VinSolutions", "Elead", "DealerSocket", "CDK"],
    withUs: "Keep your CRM. Every lead, call and booking is written into it",
    mode: "plugs-in",
  },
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

export const homeFaqs: { q: string; a: string }[] = [
  {
    q: "What's included in the {days}-day free trial?",
    a: "The AI voice agent on your sales and service lines, AI website chat and texting, CRM setup or integration with the CRM you already use, follow-up campaigns and review requests. It runs on your real phones and leads, and you get a results report at the end.",
  },
  {
    q: "Who are the {engineers} engineers?",
    a: "{engineers} RooftopIQ engineers are assigned to your store for the whole trial. One connects your phones, CRM, inventory feed and calendars and manages your data. The other trains the AI on your store, writes the hand-off rules with you and reviews conversations every day. You work with them one-on-one.",
  },
  {
    q: "What does it cost after the trial?",
    a: "Pricing is coming soon. Before your trial ends we'll walk you through your results and the plan options. Nothing continues unless you decide it should.",
  },
  {
    q: "Do we have to replace our CRM or DMS?",
    a: "No. Franchise stores usually keep their CRM and DMS, and RooftopIQ writes every lead, call summary and appointment into them. Independent dealers without a good CRM can use ours.",
  },
  {
    q: "Will the AI say something wrong about price or financing?",
    a: "It only uses what you approve: your inventory feed, store policies and current specials. It doesn't negotiate or quote rates or payments unless you allow it, and it hands those conversations to your team.",
  },
  {
    q: "Is automated calling and texting compliant?",
    a: "Consent capture, opt-out handling, quiet hours, AI and call-recording disclosures and registered business texting are set up by default. We're glad to work alongside your compliance team or attorney on your specific requirements.",
  },
];
