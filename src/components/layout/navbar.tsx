"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, MessageCircle, Search, ShieldCheck, X } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setOpen(false), 0);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  const whatsappUrl = createWhatsAppUrl(
    "Hello WA Spare Parts, I need help finding spare parts. Please advise availability, price, and shipping within Malaysia.",
  );

  return (
    <motion.header
      animate={{
        backgroundColor: isScrolled ? "rgba(5,7,12,0.88)" : "rgba(5,7,12,0.58)",
        borderColor: isScrolled ? "rgba(255,255,255,0.11)" : "rgba(255,255,255,0.06)",
      }}
      className="fixed inset-x-0 top-0 z-50 border-b backdrop-blur-2xl"
      transition={{ duration: 0.28 }}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link className="flex items-center gap-3" href="/">
          <span className="relative h-12 w-12 overflow-hidden rounded-2xl border border-[#c9a14a]/40 bg-black">
            <Image
              alt="WA Spare Parts logo"
              className="object-cover"
              fill
              sizes="48px"
              src="/images/wa-spare-parts-logo.jpeg"
            />
          </span>
            <span className="min-w-0">
              <span className="block text-sm font-bold uppercase tracking-[0.26em] text-white">
                {siteConfig.name}
              </span>
              <span className="hidden text-xs text-slate-400 sm:block">{siteConfig.slogan}</span>
            </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {siteConfig.nav.map((item) => (
            <Link
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/8 hover:text-white",
                pathname === item.href && "bg-white/10 text-white",
              )}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            aria-label="Search shop"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/6 text-slate-200 transition hover:border-[#c9a14a]/50 hover:text-white"
            href="/shop"
          >
            <Search className="h-5 w-5" />
          </Link>
          <ButtonLink external href={whatsappUrl} variant="primary">
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </ButtonLink>
        </div>

        <button
          aria-label="Open menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/8 text-white lg:hidden"
          onClick={() => setOpen(true)}
          type="button"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm lg:hidden"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
          >
            <motion.div
              animate={{ x: 0 }}
              className="ml-auto h-screen w-[min(88vw,390px)] border-l border-white/10 bg-[#090d16] p-5 shadow-2xl"
              exit={{ x: "100%" }}
              initial={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="mb-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="relative h-11 w-11 overflow-hidden rounded-2xl border border-[#c9a14a]/40">
                    <Image
                      alt="WA Spare Parts logo"
                      className="object-cover"
                      fill
                      sizes="44px"
                      src="/images/wa-spare-parts-logo.jpeg"
                    />
                  </span>
                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.2em] text-white">{siteConfig.name}</p>
                    <p className="text-xs text-slate-400">{siteConfig.city}</p>
                  </div>
                </div>
                <button
                  aria-label="Close menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/8"
                  onClick={() => setOpen(false)}
                  type="button"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-2">
                {siteConfig.nav.map((item) => (
                  <Link
                    className={cn(
                      "flex items-center justify-between rounded-2xl px-4 py-4 text-base font-semibold text-slate-200 transition hover:bg-white/8",
                      pathname === item.href && "bg-white/10 text-white",
                    )}
                    href={item.href}
                    key={item.href}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                    {pathname === item.href ? <ShieldCheck className="h-4 w-4 text-[#c9a14a]" /> : null}
                  </Link>
                ))}
              </div>

              <div className="mt-8 grid gap-3">
                <ButtonLink href="/shop" variant="secondary">
                  <Search className="h-4 w-4" />
                  Search inventory
                </ButtonLink>
                <ButtonLink external href={whatsappUrl}>
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp order
                </ButtonLink>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
