import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { site } from "@/config/site";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], display: "swap" });
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "wdth"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}: AI front desk, chat & CRM for car dealerships`,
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
    title: `${site.name}: the AI front desk for every rooftop`,
    description: site.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name}: the AI front desk for every rooftop`,
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0c1b33",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${figtree.variable} ${bricolage.variable}`}>
      <body className="flex min-h-screen flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
