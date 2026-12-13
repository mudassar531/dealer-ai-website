import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { site } from "@/config/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — AI Voice Agents, Chatbots & CRM for Car Dealerships`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "car dealership AI",
    "dealership voice agent",
    "AI receptionist for car dealers",
    "dealership chatbot",
    "automotive CRM",
    "dealership lead follow-up",
    "BDC automation",
    "service department AI",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} — AI agents that turn dealership leads into booked appointments`,
    description: site.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — AI agents for car dealerships`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#060b1a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
