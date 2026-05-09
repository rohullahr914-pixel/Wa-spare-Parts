import type { ElementType } from "react";
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Music2, Phone, Truck } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { createPageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/product/contact-form";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { PageTransition, Reveal } from "@/components/ui/reveal";

export const metadata = createPageMetadata({
  title: "Contact WA Spare Parts",
  description:
    "Contact WA Spare Parts in Kuala Lumpur for car spare parts, retail orders, wholesale auto parts inquiries, fitment support, and Malaysia shipping.",
  path: "/contact",
  keywords: ["contact WA Spare Parts", "auto parts Kuala Lumpur", "car parts Malaysia"],
});

export default function ContactPage() {
  return (
    <PageTransition>
      <section className="relative overflow-hidden pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(201,161,74,0.18),transparent_34%),linear-gradient(180deg,#070b13_0%,#05070c_75%)]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
            <Reveal>
              <div>
                <Badge tone="gold">Contact WA Spare Parts</Badge>
                <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl">
                  Need a part, SKU confirmation, or wholesale quote?
                </h1>
                <p className="mt-6 text-lg leading-8 text-slate-300">
                  Contact our Kuala Lumpur team through WhatsApp or the contact form for retail,
                  wholesale, fitment, and shipping questions across Malaysia.
                </p>
                <div className="mt-8 grid gap-4">
                  <ContactItem icon={MapPin} label="Location" value={siteConfig.location} />
                  <ContactItem icon={Truck} label="Shipping" value={`Available across ${siteConfig.country}`} />
                  <ContactItem icon={Phone} label="Phone" value={siteConfig.phone} />
                  <ContactItem icon={Mail} label="Email" value={siteConfig.email} />
                  <ContactItem icon={Clock} label="Business hours" value={siteConfig.businessHours} />
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink external href={createWhatsAppUrl("Hello WA Spare Parts, I would like to contact your team about spare parts. Please advise availability, pricing, and shipping within Malaysia.")}>
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </ButtonLink>
                  <ButtonLink external href={siteConfig.socials.tiktok} variant="secondary">
                    <Music2 className="h-4 w-4" />
                    TikTok
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <ContactForm />
            </Reveal>
          </div>

          <div className="mt-14 overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.045]">
            <div className="flex min-h-[360px] items-center justify-center premium-grid p-8 text-center">
              <div className="max-w-xl">
                <MapPin className="mx-auto h-12 w-12 text-[#c9a14a]" />
                <h2 className="mt-5 text-2xl font-semibold text-white">Find WA Spare Parts on Google Maps</h2>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Visit our Kuala Lumpur location link for directions, nearby access, and map navigation.
                  Shipping is available across Malaysia for customers outside the city.
                </p>
                <div className="mt-6 flex justify-center">
                  <ButtonLink external href={siteConfig.googleMapsUrl} variant="secondary">
                    <ExternalLink className="h-4 w-4" />
                    Open Google Maps
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
}: {
  icon: ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-4">
      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#c9a14a]/12 text-[#f4d98b]">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-slate-500">{label}</p>
        <p className="mt-1 text-sm font-semibold text-white">{value}</p>
      </div>
    </div>
  );
}
