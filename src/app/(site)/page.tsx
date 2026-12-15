import { Hero } from "@/components/sections/Hero";
import { MakesMarquee } from "@/components/sections/MakesMarquee";
import { AiTeam } from "@/components/sections/AiTeam";
import { Difference } from "@/components/sections/Difference";
import { GmDashboard } from "@/components/sections/GmDashboard";
import { TrustSection } from "@/components/sections/TrustSection";
import { WorksWith } from "@/components/sections/WorksWith";
import { LeakPoints } from "@/components/sections/LeakPoints";
import { PlatformTabs } from "@/components/sections/PlatformTabs";
import { ReplaceStack } from "@/components/sections/ReplaceStack";
import { AdsSection } from "@/components/ads/AdsSection";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { TrialSection } from "@/components/sections/TrialSection";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { Container, SectionHeading } from "@/components/ui/Section";
import { RoiCalculator } from "@/components/demo/RoiCalculator";
import { getContent } from "@/lib/content";
import { site } from "@/config/site";

export default async function HomePage() {
  const content = await getContent();
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    description: site.description,
    ...(content.contact.email ? { email: content.contact.email } : {}),
  };

  return (
    <>
      <Hero />
      <MakesMarquee />
      <WorksWith />
      <LeakPoints />
      <AiTeam />
      <PlatformTabs />
      <AdsSection />
      <Difference />
      <GmDashboard />
      <ReplaceStack />
      <HowItWorks />
      <TrialSection />
      <section id="roi" className="bg-white py-20 sm:py-28">
        <Container>
          <SectionHeading
            title="What are missed calls costing your store?"
            subtitle="Put in your own numbers. Every assumption is visible and you can change it."
          />
          <RoiCalculator className="mt-12" />
        </Container>
      </section>
      <TrustSection />
      <Testimonials />
      <Faq items={content.faqs} />
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
    </>
  );
}
