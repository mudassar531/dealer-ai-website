"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, WhatsAppIcon } from "@/components/ui/Icon";
import { useContent } from "@/components/content/ContentProvider";
import { ctaLabels, whatsappLink } from "@/lib/content-schema";
import { solutions } from "@/data/solutions";
import { cn } from "@/lib/utils";

const links = [
  { label: "Ads", href: "/solutions/meta-google-ads" },
  { label: "Live demo", href: "/demo" },
  { label: "Free trial", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const content = useContent();
  const whatsappUrl = whatsappLink(content);
  const primaryCta = ctaLabels(content);
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { scrollY } = useScroll();

  // Tuck the header away while reading down the page, bring it back on any upward scroll.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 8);
    if (menuOpen || mobileOpen) return;
    setHidden((h) => (y > 240 && y > prev + 4 ? true : y < prev - 4 ? false : h));
  });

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
    closeTimer.current = setTimeout(() => setMenuOpen(false), 140);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <motion.header
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled || mobileOpen ? "border-white/10 bg-navy-900/95 backdrop-blur-md" : "border-transparent bg-navy-900",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-6 lg:h-[70px] lg:px-8">
        <Logo onClick={closeAll} />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          <div className="relative" onMouseEnter={openMenu} onMouseLeave={scheduleClose}>
            <button
              type="button"
              className={cn(
                "flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-medium transition-colors",
                menuOpen || pathname.startsWith("/solutions") ? "text-white" : "text-slate-300 hover:text-white",
              )}
              aria-expanded={menuOpen}
              aria-haspopup="true"
              onClick={() => setMenuOpen((v) => !v)}
            >
              Product
              <ChevronDown className={cn("h-4 w-4 transition-transform duration-200", menuOpen && "rotate-180")} />
            </button>

            <AnimatePresence>
              {menuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  style={{ transformOrigin: "top center" }}
                  className="absolute top-full left-1/2 w-[680px] -translate-x-1/2 pt-3"
                >
                  <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-[0_24px_60px_-12px_rgb(7_18_36/0.45)] ring-1 ring-navy-900/10">
                    <div className="grid grid-cols-2 gap-0.5">
                      {solutions.map((s, i) => (
                        <motion.div
                          key={s.slug}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.03 * i, duration: 0.2 }}
                        >
                          <Link
                            href={`/solutions/${s.slug}`}
                            onClick={closeAll}
                            className="group flex gap-3 rounded-xl p-3 transition-colors hover:bg-paper"
                          >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-brand-400 transition-transform duration-200 group-hover:-rotate-6">
                              <Icon name={s.icon} className="h-5 w-5" />
                            </span>
                            <span>
                              <span className="block text-sm font-semibold text-navy-900">{s.name}</span>
                              <span className="mt-0.5 block text-[13px] leading-snug text-slate-500">{s.short}</span>
                            </span>
                          </Link>
                        </motion.div>
                      ))}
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
                "relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors",
                isActive(l.href) ? "text-white" : "text-slate-300 hover:text-white",
              )}
            >
              {l.label}
              {isActive(l.href) && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-brand-400"
                />
              )}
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
            {primaryCta.shortLabel}
          </ButtonLink>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((v) => !v)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={mobileOpen ? "x" : "menu"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "calc(100dvh - 64px)" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
            className="overflow-y-auto border-t border-white/10 bg-navy-900 lg:hidden"
          >
            <div className="space-y-6 px-5 py-6">
              <div className="grid gap-1">
                {solutions.map((s, i) => (
                  <motion.div
                    key={s.slug}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i + 0.05 }}
                  >
                    <Link
                      href={`/solutions/${s.slug}`}
                      onClick={closeAll}
                      className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-white hover:bg-white/5"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-brand-300 ring-1 ring-white/10">
                        <Icon name={s.icon} className="h-[18px] w-[18px]" />
                      </span>
                      <span className="font-medium">{s.name}</span>
                    </Link>
                  </motion.div>
                ))}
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
    </motion.header>
  );
}
