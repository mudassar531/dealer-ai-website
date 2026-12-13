import type { IconName } from "@/components/ui/Icon";

export type MockupKey = "voice" | "chat" | "crm" | "ads" | "service" | "reviews";

export type Solution = {
  slug: string;
  name: string;
  /** One-liner used in menus and cards. */
  short: string;
  icon: IconName;
  mockup: MockupKey;
  headline: string;
  subhead: string;
  pains: string[];
  features: { title: string; body: string; icon: IconName }[];
  steps: { title: string; body: string }[];
  outcomes: string[];
  faqs: { q: string; a: string }[];
  note?: string;
};

export const solutions: Solution[] = [
  {
    slug: "ai-voice-agent",
    name: "AI Voice Agent",
    short: "Answers every sales and service call 24/7 and books the appointment.",
    icon: "phone",
    mockup: "voice",
    headline: "An AI receptionist that answers every call on the first ring.",
    subhead:
      "Sales and service calls are answered day and night in a natural, human-sounding voice. The agent checks live inventory, answers questions, books test drives and service visits in your calendar, and hands complex calls to your team with a full summary.",
    pains: [
      "Calls roll to voicemail after hours and on busy Saturdays",
      "Service advisors can't answer phones and write up customers at the same time",
      "Callers on hold hang up and call the dealer down the street",
      "Nobody can say how many calls were missed last month",
    ],
    features: [
      {
        icon: "zap",
        title: "Answers on the first ring",
        body: "No hold music and no phone tree. Every call is picked up instantly, including overflow when your team is busy.",
      },
      {
        icon: "car",
        title: "Knows your inventory",
        body: "Connected to your live vehicle feed, so it can confirm a stock unit, trim, color and advertised price before booking a test drive.",
      },
      {
        icon: "calendar",
        title: "Books real appointments",
        body: "Schedules test drives and service visits directly in your calendar or scheduler and texts the customer a confirmation.",
      },
      {
        icon: "transfer",
        title: "Warm transfers with context",
        body: "Pricing negotiations, finance questions and upset customers go straight to a person, with a summary so nobody has to ask twice.",
      },
      {
        icon: "database",
        title: "Logs every call to your CRM",
        body: "Calls are recorded, transcribed, summarized and written to the customer record as a lead or activity.",
      },
      {
        icon: "languages",
        title: "Speaks your customers' language",
        body: "Configure English and Spanish conversations so every caller is helped in the language they're most comfortable with.",
      },
    ],
    steps: [
      {
        title: "Map your call flows",
        body: "Sales, service, parts and after-hours: we document who should get which call and what the AI may and may not say.",
      },
      {
        title: "Connect your systems",
        body: "We forward calls from your existing numbers and connect your inventory feed, calendars and CRM.",
      },
      {
        title: "Launch, listen and tune",
        body: "We review real call transcripts every week and keep improving answers, transfers and booking rates.",
      },
    ],
    outcomes: [
      "Every missed call becomes a conversation",
      "Appointments booked while the store is closed",
      "Salespeople spend time with buyers, not hold queues",
      "A recording, transcript and summary of every call",
    ],
    faqs: [
      {
        q: "Will customers know they're talking to AI?",
        a: "We recommend the agent introduces itself as the dealership's virtual assistant. It builds trust and helps you meet state disclosure and call-recording rules. Most callers simply care that they got a fast, accurate answer.",
      },
      {
        q: "Can it transfer to a real person?",
        a: "Yes. You set the rules — any finance question, anyone who asks for a person, or specific VIP customers — and the call is transferred live with a summary of the conversation so far.",
      },
      {
        q: "Do we have to change our phone number?",
        a: "No. We forward overflow, after-hours or all calls from your current numbers, so nothing changes on your website, Google Business Profile or ads.",
      },
    ],
  },
  {
    slug: "ai-chat-sms",
    name: "AI Chat & SMS",
    short: "Replies to website, social and text leads in seconds and keeps following up.",
    icon: "chat",
    mockup: "chat",
    headline: "Reply to every internet lead in seconds, not hours.",
    subhead:
      "An AI assistant for your website chat, Facebook and Instagram messages and SMS. It answers questions about specific vehicles, captures trade-in and payment preferences and books the appointment, then keeps following up until the customer buys or opts out.",
    pains: [
      "Leads arrive at 9 p.m. and get a reply the next afternoon",
      "Generic auto-responders that never answer the actual question",
      "Follow-up stops after the second unanswered text",
      "Chat tools that only collect a phone number and pass it along",
    ],
    features: [
      {
        icon: "sparkles",
        title: "Specific, instant answers",
        body: "Availability, features, trims, hours, directions and trade-in steps, answered from your real inventory and store policies.",
      },
      {
        icon: "target",
        title: "Qualifies like your best BDC rep",
        body: "Captures timeline, budget or payment range, trade-in details and financing preference without feeling like a form.",
      },
      {
        icon: "calendar",
        title: "Books the visit",
        body: "Turns interest into a confirmed test drive or appraisal appointment, with reminders that cut down on no-shows.",
      },
      {
        icon: "repeat",
        title: "Long-term follow-up",
        body: "Multi-week SMS and email follow-up that re-engages quiet leads, aged leads and unsold showroom traffic.",
      },
      {
        icon: "hand",
        title: "Human takeover in one tap",
        body: "Your team sees every conversation in a shared inbox and can step in at any moment. The AI steps back automatically.",
      },
      {
        icon: "shield",
        title: "Consent and opt-out built in",
        body: "STOP handling, quiet hours and consent capture are on by default, so automated texting stays respectful and compliant.",
      },
    ],
    steps: [
      {
        title: "Train it on your store",
        body: "Inventory feed, hours, policies, current specials and the tone of voice you want customers to hear.",
      },
      {
        title: "Connect your channels",
        body: "Website chat widget, Facebook and Instagram messaging, and a registered business texting number.",
      },
      {
        title: "Launch and review",
        body: "We review conversations weekly, close gaps in answers and report appointments set and shown.",
      },
    ],
    outcomes: [
      "Every lead gets a real answer within seconds",
      "After-hours shoppers book before they find another store",
      "Old leads come back to life with polite, persistent follow-up",
      "Your BDC focuses on hot conversations",
    ],
    faqs: [
      {
        q: "Will it quote prices or monthly payments?",
        a: "Only what you allow. By default it shares advertised prices from your feed and hands payment quotes, negotiation and credit questions to your team.",
      },
      {
        q: "Does this replace our BDC?",
        a: "It makes your BDC faster. The AI handles first response, after-hours and long-tail follow-up so your people can focus on the conversations closest to a sale.",
      },
      {
        q: "Will the chat work on our dealer website?",
        a: "It works on any site where a script tag can be added, and most dealer website providers allow third-party chat. We handle the install with your provider.",
      },
    ],
  },
  {
    slug: "dealer-crm",
    name: "Dealer CRM & Integrations",
    short: "A custom dealership CRM, or a clean integration with the one you already use.",
    icon: "kanban",
    mockup: "crm",
    headline: "One place for every lead, call, text and appointment.",
    subhead:
      "We build custom CRMs for independent and pre-owned dealers and plug AI agents into the CRMs franchise stores already run. Every conversation lands in the right customer record, assigned to the right person, with the next step already scheduled.",
    pains: [
      "Leads scattered across email, Facebook, phones and third-party sites",
      "Nobody knows who owns a lead or when someone last spoke to them",
      "Managers can't see which lead sources actually sell cars",
      "Retyping the same customer details into three different systems",
    ],
    features: [
      {
        icon: "inbox",
        title: "Unified lead inbox",
        body: "Web forms, calls, chat, SMS, social and third-party leads on one timeline per customer.",
      },
      {
        icon: "kanban",
        title: "Pipelines built for car sales",
        body: "New → contacted → appointment → showed → sold, plus pipelines for service, trade-ins and finance follow-up.",
      },
      {
        icon: "route",
        title: "Automatic lead routing",
        body: "Round-robin or rules by department, language or rooftop, with alerts when a lead waits too long.",
      },
      {
        icon: "plug",
        title: "Works with your current CRM",
        body: "Leads and AI conversation summaries delivered in ADF/XML or through your CRM's API, so your team keeps working where it already works.",
      },
      {
        icon: "list",
        title: "Tasks and follow-up on autopilot",
        body: "Reminders, sequences and overdue alerts so no lead goes cold because someone forgot.",
      },
      {
        icon: "chart",
        title: "Source-to-sale reporting",
        body: "See which sources, campaigns and salespeople produce appointments, shows and sold units.",
      },
    ],
    steps: [
      {
        title: "Audit your current stack",
        body: "We map where leads come from, where they go and where they get lost between systems.",
      },
      {
        title: "Design and integrate",
        body: "We build the pipelines, automations and integrations, then migrate your existing contacts and history.",
      },
      {
        title: "Train your team",
        body: "Short training sessions for salespeople, BDC and managers, plus written playbooks for each role.",
      },
    ],
    outcomes: [
      "Every lead has an owner and a next step",
      "Managers see the whole funnel in one dashboard",
      "No double entry between systems",
      "Marketing spend tied to cars sold",
    ],
    faqs: [
      {
        q: "We already use a dealership CRM. Do we have to switch?",
        a: "No. Most franchise dealers keep their CRM. We deliver leads and AI conversation summaries into it, typically via ADF/XML lead routing or the CRM's API where one is available.",
      },
      {
        q: "Who is the custom CRM for?",
        a: "Independent and pre-owned dealers who have outgrown spreadsheets or a generic CRM and want something built around how they actually sell.",
      },
      {
        q: "Can you migrate our existing data?",
        a: "Yes. We import contacts, vehicles of interest, notes and history from CSV exports or directly from your current system where access allows.",
      },
    ],
  },
  {
    slug: "lead-generation",
    name: "Lead Generation & Ads",
    short: "Inventory-driven Facebook, Instagram and Google campaigns that feed your AI agents.",
    icon: "megaphone",
    mockup: "ads",
    headline: "Ads that sell the cars on your lot, and leads that get answered.",
    subhead:
      "Inventory-based campaigns on Facebook, Instagram and Google send shoppers to vehicle-specific landing pages and offers. Every lead is answered by AI within seconds, so ad spend turns into appointments instead of unanswered form fills.",
    pains: [
      "Paying for leads that nobody follows up on quickly",
      "Ads still running for cars that sold last week",
      "Generic “shop now” campaigns that attract the wrong shoppers",
      "Agency reports full of clicks, not appointments or cars sold",
    ],
    features: [
      {
        icon: "car",
        title: "Inventory-synced ads",
        body: "Campaigns update as units arrive and sell, so you never pay to advertise a car that's gone.",
      },
      {
        icon: "funnel",
        title: "Offer funnels and landing pages",
        body: "Trade-in value, get pre-qualified and test-drive offers, built to convert on mobile.",
      },
      {
        icon: "clock",
        title: "Aged-inventory campaigns",
        body: "Targeted pushes for units that have sat too long, before they cost you more in floorplan.",
      },
      {
        icon: "zap",
        title: "Instant AI follow-up",
        body: "Every ad lead gets a personal reply in seconds, day or night, and a booking link that works.",
      },
      {
        icon: "users",
        title: "Database reactivation",
        body: "Win back past customers and unsold leads with equity, trade-in and service-to-sales campaigns.",
      },
      {
        icon: "chart",
        title: "Reporting to the sale",
        body: "Cost per appointment and cost per sold unit, not just cost per lead.",
      },
    ],
    steps: [
      {
        title: "Plan around your inventory",
        body: "We pick the units, offers and audiences that matter most for your store this month.",
      },
      {
        title: "Launch campaigns and funnels",
        body: "Creative, landing pages and tracking set up in your own ad accounts.",
      },
      {
        title: "Optimize for appointments",
        body: "Budgets shift toward the campaigns that produce shows and sales, reviewed every month with you.",
      },
    ],
    outcomes: [
      "Ad spend focused on the units you need to move",
      "Leads answered while they're still shopping",
      "Clear cost-per-sale reporting",
      "A growing database you own",
    ],
    faqs: [
      {
        q: "Who owns the ad accounts and data?",
        a: "You do. We work inside your Meta and Google ad accounts, so the data, audiences and history stay with the dealership.",
      },
      {
        q: "Is ad spend included in your fee?",
        a: "No. Ad spend is paid directly to the platforms, so you always see exactly what was spent.",
      },
      {
        q: "Do you follow the rules for financing ads?",
        a: "Yes. Financing offers are run under the platforms' special ad category rules, which limit certain targeting options, and include the disclosures your compliance team requires.",
      },
    ],
  },
  {
    slug: "service-department",
    name: "Service Department AI",
    short: "Fill the service drive with automated booking, reminders and win-back campaigns.",
    icon: "wrench",
    mockup: "service",
    headline: "Keep the service drive full and the phones under control.",
    subhead:
      "AI handles service scheduling calls and texts, sends reminders, follows up on declined work and brings lapsed customers back, so advisors can focus on the customers standing in front of them.",
    pains: [
      "Phones ring while advisors are busy with customers",
      "Declined repairs that nobody follows up on",
      "Customers who bought elsewhere drift away from your service drive",
      "No-shows that leave bays and technicians idle",
    ],
    features: [
      {
        icon: "calendar",
        title: "24/7 service scheduling",
        body: "Customers book by phone, chat or text at any hour, straight into your scheduler or service calendar.",
      },
      {
        icon: "bell",
        title: "Confirmations and reminders",
        body: "Automatic confirmations and reminders that reduce no-shows and keep the schedule full.",
      },
      {
        icon: "repeat",
        title: "Declined-work follow-up",
        body: "Polite, timed follow-up on recommended repairs the customer didn't approve on the day.",
      },
      {
        icon: "megaphone",
        title: "Maintenance and win-back outreach",
        body: "Due-for-service reminders and campaigns that bring lapsed customers back to your drive.",
      },
      {
        icon: "message",
        title: "“Is my car ready?” answered",
        body: "Status questions answered automatically where your DMS or service software shares repair-order status.",
      },
      {
        icon: "star",
        title: "Post-visit review requests",
        body: "Every customer is invited to leave a review after their visit, building your reputation on autopilot.",
      },
    ],
    steps: [
      {
        title: "Connect scheduling",
        body: "We connect your scheduler or calendar and set capacity, hours and service menu rules.",
      },
      {
        title: "Turn on reminders and follow-up",
        body: "Appointment reminders, declined-work follow-up and maintenance outreach, written in your store's voice.",
      },
      {
        title: "Measure fixed-ops impact",
        body: "Monthly reporting on appointments booked, shows and repair orders influenced.",
      },
    ],
    outcomes: [
      "Fewer service calls on hold",
      "Fewer no-shows and empty bays",
      "Declined work revisited automatically",
      "Lapsed customers back in the drive",
    ],
    faqs: [
      {
        q: "Which service schedulers do you work with?",
        a: "We integrate with your scheduler wherever an integration or API is available. Otherwise the AI books into a shared calendar and instantly notifies your advisors.",
      },
      {
        q: "Can it answer “is my car ready?” calls?",
        a: "Yes, when we can read repair-order status from your DMS or service software. Otherwise it takes a detailed message and texts the advisor.",
      },
      {
        q: "Will the AI diagnose problems or quote repairs?",
        a: "No. It books the visit, shares approved specials and service menu prices, and leaves diagnosis and repair quotes to your advisors and technicians.",
      },
    ],
  },
  {
    slug: "reviews-reputation",
    name: "Reviews & Reputation",
    short: "Automatic review requests, AI-drafted replies and instant alerts.",
    icon: "star",
    mockup: "reviews",
    headline: "Earn more reviews and respond to every one of them.",
    subhead:
      "Automatic review requests after every sale and service visit, AI-drafted replies for every review, and instant alerts when a customer is unhappy so a manager can respond the same day.",
    pains: [
      "Happy customers rarely leave reviews unless someone asks",
      "Reviews sit unanswered for weeks",
      "Managers find out about a 1-star review days later",
      "No idea which salespeople or advisors customers mention most",
    ],
    features: [
      {
        icon: "send",
        title: "Automatic review requests",
        body: "Every customer gets a friendly text or email invitation after a sale or service visit.",
      },
      {
        icon: "sparkles",
        title: "AI-drafted replies",
        body: "On-brand responses drafted for every review, ready for a manager to approve in one click.",
      },
      {
        icon: "bell",
        title: "Negative review alerts",
        body: "Managers are notified the moment a low rating appears, so problems get handled fast.",
      },
      {
        icon: "inbox",
        title: "All reviews in one place",
        body: "Google and Facebook reviews in a single feed with trends by month and by location.",
      },
      {
        icon: "trophy",
        title: "Team leaderboards",
        body: "See which salespeople and advisors customers mention most, and celebrate them.",
      },
      {
        icon: "shield",
        title: "Policy-safe by design",
        body: "Every customer is invited to review, not just the happy ones, in line with Google's and the FTC's review rules.",
      },
    ],
    steps: [
      {
        title: "Connect your profiles",
        body: "Google Business Profile and Facebook pages for every rooftop.",
      },
      {
        title: "Automate the asks",
        body: "Review requests triggered by sold deals and closed repair orders.",
      },
      {
        title: "Respond and report",
        body: "AI-drafted replies, manager alerts and a monthly reputation report.",
      },
    ],
    outcomes: [
      "A steady flow of fresh reviews",
      "Every review answered",
      "Unhappy customers reached the same day",
      "Your team recognized by name",
    ],
    faqs: [
      {
        q: "Is it OK to ask for reviews by text?",
        a: "Yes, when the customer has agreed to receive texts and you ask every customer, not only the ones you expect to be happy. We configure it that way by default.",
      },
      {
        q: "Which review sites do you support?",
        a: "Google Business Profile and Facebook for every rooftop, with links to other sites you care about added to the request.",
      },
    ],
    note: "We never write, buy or filter reviews. Every customer is invited, and every review is real.",
  },
];

export function getSolution(slug: string) {
  return solutions.find((s) => s.slug === slug);
}
