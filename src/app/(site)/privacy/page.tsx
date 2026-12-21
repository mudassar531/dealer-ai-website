import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/config/site";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
};

export default async function PrivacyPage() {
  const { contact } = await getContent();
  return (
    <LegalPage title="Privacy Policy" updated="December 2026">
      <p>
        This policy explains how {site.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects and uses information
        through this website. It covers this marketing website only. Services we provide to dealerships are governed by
        the agreement with each dealership.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Information you submit</strong>: when you request a demo or contact us, we collect your name, work
          email, phone number, dealership, role and anything you choose to tell us.
        </li>
        <li>
          <strong>Usage data</strong>: we use privacy-friendly, cookie-free analytics to understand which pages are
          visited. This data is aggregated and is not used to identify you.
        </li>
        <li>
          <strong>Demo tools</strong>: the chat demo, voice demo and ROI calculator run in your browser. We do not store
          what you type into them.
        </li>
      </ul>

      <h2 id="ai-website-chat">AI website chat</h2>
      <p>
        Unlike the scripted demos, the site-wide &ldquo;Ask our AI&rdquo; chat sends your message and recent conversation
        turns to Google Gemini to generate a reply. Your browser keeps up to 30 recent messages in session storage for
        the current tab session. Please don&apos;t enter customer details, financing information, or passwords. See the{" "}
        <a href="https://aistudio.google.com/docs/terms" className="font-semibold text-brand-700 underline">
          Gemini API terms
        </a>{" "}
        for how Google handles chat data.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>To respond to your request, schedule demos and prepare your missed-lead audit.</li>
        <li>To contact you about our services by email, phone or WhatsApp, which you can opt out of at any time.</li>
        <li>To improve this website.</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>Service providers</h2>
      <p>
        We use trusted providers to host this website, store form submissions and send notifications (for example,
        website hosting, secure file storage, email and CRM tools). Those providers process that information on our behalf.
        The AI website chat uses Google Gemini as described above.
      </p>

      <h2>Retention and security</h2>
      <p>
        We keep enquiry information for as long as needed to respond and maintain our business relationship, and we
        protect it with access controls and encryption in transit.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us to access, correct or delete your information, or stop contacting you, at any time
        {contact.email ? (
          <>
            {" "}by emailing <a className="font-semibold text-brand-700" href={`mailto:${contact.email}`}>{contact.email}</a>
          </>
        ) : null}
        . Residents of certain US states may have additional rights under state privacy laws, and we will honor them.
      </p>

      <h2>Changes</h2>
      <p>We may update this policy. The &ldquo;last updated&rdquo; date above shows when it last changed.</p>
    </LegalPage>
  );
}
