import { Hero } from "@/components/sections/Hero";
import { WorksWith } from "@/components/sections/WorksWith";
import { LeakPoints } from "@/components/sections/LeakPoints";
import { PlatformTabs } from "@/components/sections/PlatformTabs";
import { VoiceSpotlight } from "@/components/sections/VoiceSpotlight";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { Comparison } from "@/components/sections/Comparison";
import { Security } from "@/components/sections/Security";
import { Faq } from "@/components/sections/Faq";
import { CtaBand } from "@/components/sections/CtaBand";
import { Container, SectionHeading } from "@/components/ui/Section";
import { RoiCalculator } from "@/components/demo/RoiCalculator";
import { homeFaqs } from "@/data/home";
import { site } from "@/config/site";

export default function HomePage() {
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    description: site.description,
    ...(site.contactEmail ? { email: site.contactEmail } : {}),
  };

  return (
    <>
      <Hero />
      <WorksWith />
      <LeakPoints />
      <PlatformTabs />
      <VoiceSpotlight />
      <HowItWorks />
      <section id="roi" className="relative bg-slate-50 py-20 sm:py-28">
        <div className="absolute inset-0 bg-grid-light mask-fade-y" aria-hidden="true" />
        <Container className="relative">
          <SectionHeading
            eyebrow="ROI calculator"
            title="What are missed calls and slow replies costing you?"
            subtitle="Plug in your store's numbers. Every assumption is visible and editable."
          />
          <RoiCalculator className="mt-14" />
        </Container>
      </section>
      <Testimonials />
      <Comparison />
      <Security />
      <Faq items={homeFaqs} />
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
    </>
  );
}
