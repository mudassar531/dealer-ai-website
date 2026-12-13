import { WhatsAppIcon } from "@/components/ui/Icon";
import { whatsappLink, type SiteContent } from "@/lib/content-schema";

export function WhatsAppFloat({ content }: { content: SiteContent }) {
  const url = whatsappLink(content);
  if (!url) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_12px_32px_-8px_rgb(37_211_102/0.7)] transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <span className="absolute inset-0 -z-10 animate-ping-slow rounded-full bg-[#25D366]" aria-hidden="true" />
      <WhatsAppIcon className="h-7 w-7" />
      <span className="hidden pr-1 text-sm font-semibold sm:group-hover:inline">Chat with us</span>
    </a>
  );
}
