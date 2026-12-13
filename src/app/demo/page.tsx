import type { Metadata } from "next";
import { MessageSquareText, PhoneCall } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Container, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { ChatDemo } from "@/components/demo/ChatDemo";
import { VoiceDemo } from "@/components/demo/VoiceDemo";
import { RoiCalculator } from "@/components/demo/RoiCalculator";
import { CtaBand } from "@/components/sections/CtaBand";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Live Demos: AI Voice Agent, Chatbot & ROI Calculator",
  description:
    "Try a dealership AI chat assistant, watch an AI voice agent handle sales and service calls, and estimate your ROI.",
  alternates: { canonical: "/demo" },
};

export default function DemoPage() {
  return (
    <>
      <PageHero
        eyebrow="Interactive demos"
        title="See it work before you talk to anyone."
        subtitle="Chat with a demo dealership assistant, watch the voice agent handle real-world calls, and estimate what it's worth to your store."
      >
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="#chat" variant="light">
            <MessageSquareText className="h-4 w-4" /> Chat demo
          </ButtonLink>
          <ButtonLink href="#voice" variant="outlineLight">
            <PhoneCall className="h-4 w-4" /> Voice demo
          </ButtonLink>
          <ButtonLink href="#roi" variant="outlineLight">
            ROI calculator
          </ButtonLink>
        </div>
      </PageHero>

      <section id="chat" className="bg-slate-50 py-20 sm:py-28">
        <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="AI chat & SMS"
              title="Ask it what your customers ask."
              subtitle="This assistant works for a fictional store, Sample Motors. Tap a suggestion or type your own question: availability, trade-ins, financing, service or hours."
            />
            <ul className="mt-8 space-y-3 text-[15px] text-slate-700">
              <li>• Answers from inventory and store policies, never made-up details</li>
              <li>• Books test drives and service visits, then confirms by text</li>
              <li>• Hands finance and pricing questions to a person, with the full transcript</li>
            </ul>
            <p className="mt-6 text-sm text-slate-500">
              Demo responses are scripted for this page. Your live assistant uses AI trained on your own inventory,
              policies and tone.
            </p>
          </div>
          <ChatDemo />
        </Container>
      </section>

      <section id="voice" className="bg-white py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="AI voice agent"
            title="Watch the AI handle a sales call and a service call."
            subtitle="Press play to follow the conversation, and watch the customer record fill itself in as the call happens."
          />
          <VoiceDemo className="mx-auto mt-14 max-w-6xl" />
          {site.demoPhoneNumber && (
            <p className="mt-8 text-center text-lg text-slate-700">
              Prefer to hear it live? Call our demo line:{" "}
              <a href={`tel:${site.demoPhoneNumber.replace(/[^\d+]/g, "")}`} className="font-bold text-brand-600">
                {site.demoPhoneNumber}
              </a>
            </p>
          )}
        </Container>
      </section>

      <section id="roi" className="bg-slate-50 py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="ROI calculator"
            title="What is a missed lead worth to your store?"
            subtitle="Use your own numbers. Every assumption is visible and editable."
          />
          <RoiCalculator className="mt-14" />
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
