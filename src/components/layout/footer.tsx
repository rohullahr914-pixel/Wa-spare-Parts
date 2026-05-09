import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Mail, MapPin, MessageCircle, Music2, Phone, ShieldCheck, Truck } from "lucide-react";
import { DEVELOPER_LINKEDIN, siteConfig } from "@/constants/site";
import { createWhatsAppUrl } from "@/lib/whatsapp";

const footerLinks = [
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/categories" },
  { label: "Brands", href: "/brands" },
  { label: "Wholesale", href: "/wholesale" },
  { label: "Shipping", href: "/shipping" },
  { label: "FAQ", href: "/faq" },
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
  { label: "Admin", href: "/admin/login" },
];

export function Footer() {
  const developerCredit = "Website designed and developed by Rohullah";
  const developerLinkedIn = DEVELOPER_LINKEDIN.trim();

  return (
    <footer className="border-t border-white/10 bg-[#03050a]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr_0.85fr]">
          <div>
            <Link className="flex items-center gap-4" href="/">
              <span className="relative h-16 w-16 overflow-hidden rounded-2xl border border-[#c9a14a]/35 bg-black">
                <Image
                  alt="WA Spare Parts logo"
                  className="object-cover"
                  fill
                  sizes="64px"
                  src="/images/wa-spare-parts-logo.jpeg"
                />
              </span>
              <span>
                <span className="block text-lg font-bold uppercase tracking-[0.28em] text-white">
                  {siteConfig.name}
                </span>
                <span className="text-sm text-[#c9a14a]">{siteConfig.slogan}</span>
              </span>
            </Link>
            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-400">
              Automotive replacement parts for retail customers, workshops, fleets, and wholesale
              buyers. Based in Kuala Lumpur with shipping available across Malaysia.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold text-slate-300">
              {["Retail", "Wholesale", "Malaysia shipping", "WhatsApp orders"].map((item) => (
                <span className="rounded-full border border-white/10 bg-white/6 px-3 py-2" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.24em] text-white">Explore</h3>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {footerLinks.map((item) => (
                <Link className="text-sm text-slate-400 transition hover:text-white" href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.24em] text-white">Contact</h3>
            <div className="mt-5 space-y-4 text-sm text-slate-400">
              <p className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-[#c9a14a]" />
                {siteConfig.location}
              </p>
              <p className="flex gap-3">
                <Truck className="h-5 w-5 shrink-0 text-[#c9a14a]" />
                Shipping available across {siteConfig.country}
              </p>
              <p className="flex gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[#c9a14a]" />
                {siteConfig.phone}
              </p>
              <p className="flex gap-3">
                <Mail className="h-5 w-5 shrink-0 text-[#c9a14a]" />
                {siteConfig.email}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs font-bold text-slate-200 transition hover:border-[#c9a14a]/45 hover:text-white"
                  href={siteConfig.socials.tiktok}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <Music2 className="h-4 w-4" />
                  TikTok
                </a>
                <a
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-4 py-2 text-xs font-bold text-slate-200 transition hover:border-[#c9a14a]/45 hover:text-white"
                  href={siteConfig.googleMapsUrl}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <ExternalLink className="h-4 w-4" />
                  Google Maps
                </a>
              </div>
              <a
                className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-5 py-3 text-sm font-bold text-[#062814] transition hover:bg-[#32e175]"
                href={createWhatsAppUrl("Hello WA Spare Parts, I need assistance with spare parts. Please advise availability, pricing, and shipping within Malaysia.")}
                rel="noopener noreferrer"
                target="_blank"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>&copy; 2026 {siteConfig.name}. All rights reserved.</p>
          <div className="flex flex-col gap-3 md:items-end">
            <p className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#c9a14a]" />
              Payment methods: bank transfer, cash, and card.
            </p>
            {developerLinkedIn ? (
              <a
                className="text-[11px] text-slate-600 transition hover:text-slate-300"
                href={developerLinkedIn}
                rel="noopener noreferrer"
                target="_blank"
              >
                {developerCredit}
              </a>
            ) : (
              <p className="text-[11px] text-slate-600">{developerCredit}</p>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
