import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/LegalPage";
import { site } from "@/config/site";
import { getContent } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Service",
  alternates: { canonical: "/terms" },
};

export default async function TermsPage() {
  const { contact } = await getContent();
  return (
    <LegalPage title="Terms of Service" updated="December 2026">
      <p>
        These terms govern your use of the {site.name} website. By using the site, you agree to them. Services provided
        to dealerships are covered by a separate written agreement.
      </p>

      <h2>Website content</h2>
      <p>
        Content on this website is for general information. Product demos, mockups and sample dashboards use fictional
        data for illustration. ROI estimates are calculated from the inputs you provide and are not a guarantee of
        results.
      </p>

      <h2>Acceptable use</h2>
      <p>
        Don&apos;t misuse the website: no attempts to disrupt it, gain unauthorized access, or submit false or
        automated form entries.
      </p>

      <h2>Trademarks</h2>
      <p>
        Third-party product and company names mentioned on this site are trademarks of their respective owners. They
        are used only to describe compatibility and do not imply endorsement or partnership.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        The website is provided &ldquo;as is&rdquo;. To the extent permitted by law, {site.name} is not liable for any
        indirect or consequential damages arising from use of the website.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms?{" "}
        {contact.email ? (
          <a className="font-semibold text-brand-700" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
        ) : (
          "Use the contact page."
        )}
      </p>
    </LegalPage>
  );
}
