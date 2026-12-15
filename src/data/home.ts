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

/**
 * Logos shown beside tool names in the "replace your stack" table. Files live in
 * public/logos/vendors and are each vendor's own site icon (Zapier's mark is from Simple Icons).
 * They're trademarks of their owners, shown for comparison only. Tools without a logo get an icon.
 */
export const toolLogos: Record<string, string> = {
  Podium: "podium",
  Kenect: "kenect",
  "CarNow ReConnect": "carnow",
  Gubagoo: "gubagoo",
  ActivEngage: "activengage",
  CarNow: "carnow",
  Impel: "impel",
  Toma: "toma",
  "Car Wars": "carwars",
  CallRevu: "callrevu",
  Birdeye: "birdeye",
  Reputation: "reputation",
  Calendly: "calendly",
  Mailchimp: "mailchimp",
  Zapier: "zapier",
  Xtime: "xtime",
  myKaarma: "mykaarma",
  VinSolutions: "vinsolutions",
  DealerSocket: "dealersocket",
  CDK: "cdk",
};

export const toolIcons: Record<string, IconName> = {
  "CRM campaign tools": "send",
  "Outsourced BDC": "users",
  "Answering service": "phone",
  "Local ad agency": "megaphone",
  "Video production": "video",
  Elead: "kanban",
};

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

/**
 * "The RooftopIQ difference" table on the home page: how each part of the store runs
 * without RooftopIQ and with it. Keep claims to what the product does; no invented results.
 */
export const difference: { icon: IconName; area: string; before: string; after: string }[] = [
  {
    icon: "moon",
    area: "After-hours coverage",
    before: "Calls after closing ring out to voicemail and leads wait until morning",
    after: "Every call, text and chat answered 24/7, including weekends and holidays",
  },
  {
    icon: "clock",
    area: "Lead response time",
    before: "Internet leads wait hours for a first reply while shoppers keep looking",
    after: "First reply in seconds, with the exact car and a link to book the visit",
  },
  {
    icon: "repeat",
    area: "Follow-up",
    before: "Follow-up stops after two or three unanswered attempts",
    after: "Multi-week text and email follow-up that stops the moment they reply",
  },
  {
    icon: "wrench",
    area: "Service drive",
    before: "Advisors juggle ringing phones and the customer in front of them",
    after: "Service calls answered and booked straight into your scheduler",
  },
  {
    icon: "database",
    area: "Customer database",
    before: "Declined work and lapsed customers never hear from you again",
    after: "Declined-work and win-back campaigns bring them back to the drive",
  },
  {
    icon: "plug",
    area: "Operations",
    before: "Texting, chat, calls, reviews and ads spread across separate vendors",
    after: "One platform that writes every lead, call and booking into your CRM",
  },
  {
    icon: "chart",
    area: "Management view",
    before: "Nobody can say which lead source actually sold the car",
    after: "Source-to-sale reporting: appointments, shows and sold units by source",
  },
];

/**
 * "Your AI team" section: the product presented as one agent per department.
 * `feed` is a sample shift shown in the card (illustrative, not real customers).
 */
export const agents: {
  key: string;
  name: string;
  department: string;
  icon: IconName;
  summary: string;
  tasks: string[];
  href: string;
  feed: { time: string; text: string }[];
}[] = [
  {
    key: "sales",
    name: "Sales Agent",
    department: "Sales",
    icon: "car",
    summary: "Answers sales calls, chats and texts from your live inventory and books the test drive.",
    tasks: ["Answers on the first ring, 24/7", "Quotes only what you approve", "Hands hot buyers to your reps"],
    href: "/solutions/ai-voice-agent",
    feed: [
      { time: "9:42 PM", text: "Answered a call about a certified RAV4 Hybrid" },
      { time: "9:44 PM", text: "Texted photos, stock number and a booking link" },
      { time: "9:45 PM", text: "Test drive booked for Saturday 10:30 AM" },
      { time: "8:02 AM", text: "Handed to the sales manager with a call summary" },
    ],
  },
  {
    key: "service",
    name: "Service Agent",
    department: "Service",
    icon: "wrench",
    summary: "Books service around the clock, answers “is my car ready?” and follows up on declined work.",
    tasks: ["Books into your scheduler", "Confirms and reminds", "Follows up on declined repairs"],
    href: "/solutions/service-department",
    feed: [
      { time: "6:15 AM", text: "Booked an oil change and tire rotation for Tuesday 8:00 AM" },
      { time: "6:16 AM", text: "Sent the confirmation and added a reminder" },
      { time: "11:20 AM", text: "Answered “is my car ready?” from repair-order status" },
      { time: "4:05 PM", text: "Followed up on declined brake work from last month" },
    ],
  },
  {
    key: "bdc",
    name: "BDC Agent",
    department: "BDC & follow-up",
    icon: "repeat",
    summary: "Works every internet lead for weeks, re-engages old leads and stops the moment they reply.",
    tasks: ["Replies to new leads in seconds", "Multi-week text and email follow-up", "Revives aged leads in your CRM"],
    href: "/solutions/ai-chat-sms",
    feed: [
      { time: "Day 1", text: "Replied to a third-party lead in 9 seconds" },
      { time: "Day 4", text: "Sent two similar trims in stock and a booking link" },
      { time: "Day 19", text: "Text 7 of 12: the customer replied" },
      { time: "Day 19", text: "Appointment set and written to the CRM" },
    ],
  },
  {
    key: "reputation",
    name: "Reputation Agent",
    department: "Reviews",
    icon: "star",
    summary: "Asks every sold and serviced customer for a review and drafts replies for you to approve.",
    tasks: ["Review requests after every sale and RO", "AI-drafted replies", "Instant alerts on unhappy customers"],
    href: "/solutions/reviews-reputation",
    feed: [
      { time: "2:10 PM", text: "Sent a review request after a vehicle delivery" },
      { time: "2:48 PM", text: "New 5-star Google review received" },
      { time: "2:49 PM", text: "Reply drafted and waiting for your approval" },
      { time: "5:30 PM", text: "Alerted the service manager about a 2-star review" },
    ],
  },
  {
    key: "marketing",
    name: "Marketing Agent",
    department: "Marketing",
    icon: "megaphone",
    summary: "Runs local Meta and Google campaigns with AI-made videos of the cars on your lot.",
    tasks: ["Local radius targeting", "A video for every car", "Leads go straight to the BDC Agent"],
    href: "/solutions/meta-google-ads",
    feed: [
      { time: "Mon", text: "Made walkaround videos for 14 new arrivals" },
      { time: "Tue", text: "Launched a 25-mile campaign for used SUVs" },
      { time: "Wed", text: "New Facebook lead passed to the BDC Agent" },
      { time: "Fri", text: "Weekly cost-per-appointment report sent" },
    ],
  },
];
