import { Building2, CheckCircle2, MessageCircle, PackageCheck, Truck } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { createWholesaleWhatsAppUrl } from "@/lib/whatsapp";
import { createPageMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { PageTransition, Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";
import { WholesaleForm } from "@/components/product/wholesale-form";

export const metadata = createPageMetadata({
  title: "Wholesale Car Parts Malaysia",
  description:
    "Request wholesale car parts pricing from WA Spare Parts in Kuala Lumpur for workshops, resellers, fleet operators, and Malaysia-wide shipping.",
  path: "/wholesale",
  keywords: ["wholesale car parts Malaysia", "auto parts supplier Kuala Lumpur", "B2B spare parts Malaysia"],
});

const benefits = [
  { title: "Bulk pricing", text: "Request structured quotes for recurring and high-volume spare parts needs.", icon: PackageCheck },
  { title: "Workshop supply", text: "Support for service centers that need predictable replenishment and clear fitment notes.", icon: Building2 },
  { title: "Malaysia shipping", text: `Wholesale order shipping is available across ${siteConfig.country}.`, icon: Truck },
  { title: "Fast follow-up", text: "WhatsApp-ready messaging helps move wholesale conversations from request to quotation quickly.", icon: MessageCircle },
];

export default function WholesalePage() {
  return (
    <PageTransition>
      <section className="relative overflow-hidden pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_10%,rgba(201,161,74,0.2),transparent_34%),linear-gradient(180deg,#070b13_0%,#05070c_75%)]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <Reveal>
              <div>
                <Badge tone="gold">B2B wholesale</Badge>
                <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl">
                  Wholesale spare parts supply for serious automotive businesses.
                </h1>
                <p className="mt-6 text-lg leading-8 text-slate-300">
                  Request bulk pricing for workshops, resellers, fleet operators, and export
                  buyers. Share your product needs, quantities, preferred brands, and delivery
                  requirements for shipping across Malaysia.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink external href={createWholesaleWhatsAppUrl()}>
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp wholesale
                  </ButtonLink>
                  <ButtonLink href="/shop" variant="secondary">
                    Browse inventory
                  </ButtonLink>
                </div>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {["RM pricing", "Retail and B2B separation", "Stock status support", "Malaysia-wide shipping"].map((item) => (
                    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.045] p-4" key={item}>
                      <CheckCircle2 className="h-5 w-5 text-[#c9a14a]" />
                      <span className="text-sm font-semibold text-slate-100">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <WholesaleForm />
            </Reveal>
          </div>

          <section className="mt-20">
            <SectionHeader
              description="Designed around the way workshops and procurement teams actually request parts."
              eyebrow="Wholesale benefits"
              title="Built for recurring demand, volume quotes, and quick communication."
            />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <Reveal delay={index * 0.05} key={benefit.title}>
                    <div className="h-full rounded-[26px] border border-white/10 bg-white/[0.045] p-6">
                      <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c9a14a]/12 text-[#f4d98b]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h2 className="text-xl font-semibold text-white">{benefit.title}</h2>
                      <p className="mt-3 text-sm leading-7 text-slate-400">{benefit.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </section>
        </div>
      </section>
    </PageTransition>
  );
}
