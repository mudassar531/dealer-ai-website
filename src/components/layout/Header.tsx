"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";
import { primaryCta, whatsappUrl } from "@/config/site";
import { solutions } from "@/data/solutions";
import { cn } from "@/lib/utils";

const links = [
  { label: "Demo", href: "/demo" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeAll = () => {
    setMenuOpen(false);
    setMobileOpen(false);
  };

  const openMenu = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMenuOpen(true);
  };
  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setMenuOpen(false), 120);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-300",
        scrolled || mobileOpen
          ? "bg-navy-950/90 shadow-[0_1px_0_rgb(255_255_255/0.06)] backdrop-blur-xl"
          : "bg-navy-950",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-6 lg:h-[72px] lg:px-8">
        <Logo onClick={closeAll} />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          <div className="relative" onMouseEnter={openMenu} onMouseLeave={scheduleClose}>
            <button
              type="button"
              className={cn(
                "flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-medium transition-colors",
                menuOpen || pathname.startsWith("/solutions")
                  ? "text-white"
                  : "text-slate-300 hover:text-white",
              )}
              aria-expanded={menuOpen}
              aria-haspopup="true"
              onClick={() => setMenuOpen((v) => !v)}
            >
              Solutions
              <ChevronDown className={cn("h-4 w-4 transition-transform", menuOpen && "rotate-180")} />
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.16 }}
                  className="absolute top-full left-1/2 w-[720px] -translate-x-1/2 pt-3"
                >
                  <div className="overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-900/5">
                    <div className="grid grid-cols-2 gap-1 p-3">
                      {solutions.map((s) => (
                        <Link
                          key={s.slug}
                          href={`/solutions/${s.slug}`}
                          onClick={closeAll}
                          className="group flex gap-3 rounded-xl p-3 transition-colors hover:bg-slate-50"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                            <Icon name={s.icon} className="h-5 w-5" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-slate-900">{s.name}</span>
                            <span className="mt-0.5 block text-[13px] leading-snug text-slate-500">
                              {s.short}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                    <div className="flex items-center justify-between bg-slate-50 px-6 py-3.5 text-sm">
                      <span className="text-slate-600">Not sure where to start?</span>
                      <Link
                        href="/demo"
                        onClick={closeAll}
                        className="inline-flex items-center gap-1 font-semibold text-brand-600 hover:text-brand-700"
                      >
                        Try the live demos <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-full px-4 py-2 text-[15px] font-medium transition-colors",
                isActive(l.href) ? "text-white" : "text-slate-300 hover:text-white",
              )}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Chat with us on WhatsApp"
            >
              <WhatsAppIcon className="h-5 w-5" />
            </a>
          )}
          <ButtonLink href={primaryCta.href} size="sm" className="h-10 px-5">
            {primaryCta.label}
          </ButtonLink>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 64px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-y-auto border-t border-white/10 bg-navy-950 lg:hidden"
          >
            <div className="space-y-6 px-5 py-6">
              <div>
                <p className="mb-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">Solutions</p>
                <div className="grid gap-1">
                  {solutions.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/solutions/${s.slug}`}
                      onClick={closeAll}
                      className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-white hover:bg-white/5"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-brand-300 ring-1 ring-white/10">
                        <Icon name={s.icon} className="h-[18px] w-[18px]" />
                      </span>
                      <span className="font-medium">{s.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
              <div className="grid gap-1 border-t border-white/10 pt-4">
                {links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={closeAll}
                    className="rounded-xl px-2 py-2.5 text-lg font-medium text-white hover:bg-white/5"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
              <div className="grid gap-3">
                <ButtonLink href={primaryCta.href} size="lg" onClick={closeAll}>
                  {primaryCta.label}
                </ButtonLink>
                {whatsappUrl && (
                  <ButtonLink href={whatsappUrl} variant="outlineLight" size="lg">
                    <WhatsAppIcon className="h-5 w-5" /> Chat on WhatsApp
                  </ButtonLink>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
