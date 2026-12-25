import { GoogleTag } from "@/components/analytics/GoogleTag";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { ContentProvider } from "@/components/content/ContentProvider";
import { getContent } from "@/lib/content";

/** Public marketing pages. Content comes live from the content store (edited in /admin). */
export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const content = await getContent();
  // The AI chat widget appears only once a Gemini key is configured (see src/app/api/chat/route.ts).
  const aiChat = Boolean(process.env.GEMINI_API_KEY);
  return (
    <ContentProvider value={content}>
      <a
        href="#main"
        className="sr-only z-[100] rounded-md bg-white px-4 py-2 text-slate-900 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <AnnouncementBar content={content} />
      <Header />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer content={content} />
      <WhatsAppFloat content={content} left={aiChat} />
      {aiChat && <ChatWidget />}
      <GoogleTag />
    </ContentProvider>
  );
}
