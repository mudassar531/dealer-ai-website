import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "@/components/ui/Icon";
import { site } from "@/config/site";
import { whatsappLink, type SiteContent } from "@/lib/content-schema";
import { solutions } from "@/data/solutions";

const company = [
  { label: "About", href: "/about" },
  { label: "Free trial", href: "/pricing" },
  { label: "Live demos", href: "/demo" },
  { label: "ROI calculator", href: "/demo#roi" },
  { label: "Contact", href: "/contact" },
];

const legal = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms of service", href: "/terms" },
];

export function Footer({ content }: { content: SiteContent }) {
  const whatsappUrl = whatsappLink(content);
  const c = content.contact;
  const socials = [
    { href: content.social.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
    { href: content.social.facebook, label: "Facebook", Icon: FacebookIcon },
    { href: content.social.instagram, label: "Instagram", Icon: InstagramIcon },
    { href: content.social.youtube, label: "YouTube", Icon: YouTubeIcon },
  ].filter((s) => s.href);

  return (
    <footer className="bg-navy-950 text-slate-400">
      <div className="lot-line text-white/10" aria-hidden="true" />
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed">
              {site.tagline}. AI voice agents, chat and texting, CRM and lead generation for car
              dealerships, set up and managed by our engineers.
            </p>
            <ul className="mt-6 space-y-3 text-[15px]">
              {c.email && (
                <li>
                  <a
                    href={`mailto:${c.email}`}
                    className="inline-flex items-center gap-2.5 hover:text-white"
                  >
                    <Mail className="h-4 w-4 text-brand-400" /> {c.email}
                  </a>
                </li>
              )}
              {whatsappUrl && (
                <li>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 hover:text-white"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-emerald-400" /> WhatsApp {c.whatsappDisplay}
                  </a>
                </li>
              )}
              {c.location && (
                <li className="inline-flex items-center gap-2.5">
                  <MapPin className="h-4 w-4 text-brand-400" /> {c.location}
                </li>
              )}
            </ul>
            {socials.length > 0 && (
              <div className="mt-6 flex gap-2">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-slate-300 ring-1 ring-white/10 hover:bg-white/10 hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <FooterCol title="Solutions" links={solutions.map((s) => ({ label: s.name, href: `/solutions/${s.slug}` }))} />
            <FooterCol title="Company" links={company} />
            <FooterCol title="Legal" links={legal} />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.name}. All rights reserved.
          </p>
          <p className="max-w-2xl text-xs leading-relaxed text-slate-500 sm:text-right">
            Product and company names are trademarks of their respective owners and are mentioned only
            to describe compatibility. Their use does not imply endorsement or partnership.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h3 className="font-display text-sm font-semibold text-white">{title}</h3>
      <ul className="mt-4 space-y-3 text-[15px]">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
