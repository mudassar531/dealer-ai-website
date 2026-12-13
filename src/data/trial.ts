import { Database, Headset } from "lucide-react";

/** What the 14-day free trial includes (shown on the window sticker). */
export const trialEquipment = [
  "AI voice agent on your sales and service lines",
  "AI website chat and two-way texting",
  "CRM setup, or integration with the CRM you have",
  "Follow-up campaigns for new and old leads",
  "Review requests after every sale and repair order",
  "A results report at the end of the trial",
];

/** The two engineers assigned to every trial store. */
export const engineers = [
  {
    icon: Database,
    title: "Integration and data engineer",
    body: "Connects your phones, CRM, inventory feed and calendars, and manages your data for the whole trial.",
  },
  {
    icon: Headset,
    title: "AI and call-flow engineer",
    body: "Trains the AI on your store, writes the hand-off rules with you and reviews conversations every day.",
  },
];
