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
          <strong>Usage data</strong>: we use Vercel Analytics, which sets no cookies, and Google Analytics, which does, to
          understand which pages are visited and whether our ads bring trial requests. What you type into a form is
          never sent to them, and we do not use this data to identify you.
        </li>
        <li>
          <strong>Demo tools</strong>: the chat demo, voice demo and ROI calculator run in your browser. We do not store
          what you type into them.
        </li>
      </ul>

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
        website hosting, secure file storage, email and CRM tools). They process information only on our behalf.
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
