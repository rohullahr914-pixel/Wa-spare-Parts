import type { Metadata } from "next";
import type { ElementType } from "react";
import { Clock, MapPin, MessageCircle, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { PageTransition, Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata: Metadata = {
  title: "Shipping",
  description: "WA Spare Parts shipping information. Shipping is available across Malaysia from Kuala Lumpur.",
};

const steps = [
  {
    title: "Confirm the right part",
    text: "Share the product SKU, vehicle make, model, year, variant, and any part number before payment.",
    icon: ShieldCheck,
  },
  {
    title: "Check stock and quote",
    text: "Our team confirms availability, final price, shipping method, and estimated delivery timing.",
    icon: PackageCheck,
  },
  {
    title: "Ship across Malaysia",
    text: "Orders can be shipped from Kuala Lumpur to customers across Malaysia after payment confirmation.",
    icon: Truck,
  },
];

export default function ShippingPage() {
  return (
    <PageTransition>
      <section className="relative overflow-hidden pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(201,161,74,0.18),transparent_34%),linear-gradient(180deg,#070b13_0%,#05070c_75%)]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <Reveal>
              <div>
                <Badge tone="gold">Shipping</Badge>
                <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl">
                  Shipping available across Malaysia.
                </h1>
                <p className="mt-6 text-lg leading-8 text-slate-300">
                  WA Spare Parts is based in {siteConfig.city}. We support retail and wholesale
                  customers with shipping across {siteConfig.country}, subject to product
                  availability, destination, size, and confirmed order details.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink external href={createWhatsAppUrl("Hello WA Spare Parts, I would like to check shipping for a spare parts order within Malaysia.")}>
                    <MessageCircle className="h-4 w-4" />
                    Ask about shipping
                  </ButtonLink>
                  <ButtonLink href="/contact" variant="secondary">
                    Contact page
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="grid gap-4 rounded-[30px] border border-white/10 bg-white/[0.045] p-6">
                <Info icon={MapPin} label="Dispatch base" value={siteConfig.location} />
                <Info icon={Truck} label="Coverage" value={`Shipping available across ${siteConfig.country}`} />
                <Info icon={Clock} label="Timing" value="Confirmed after stock, destination, and courier details are checked." />
              </div>
            </Reveal>
          </div>

          <section className="mt-20">
            <SectionHeader
              description="A simple process keeps customers informed before payment and dispatch."
              eyebrow="Shipping process"
              title="Confirm fitment, quote shipping, then arrange delivery."
            />
            <div className="grid gap-5 md:grid-cols-3">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <Reveal delay={index * 0.05} key={step.title}>
                    <div className="h-full rounded-[26px] border border-white/10 bg-white/[0.045] p-6">
                      <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c9a14a]/12 text-[#f4d98b]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h2 className="text-xl font-semibold text-white">{step.title}</h2>
                      <p className="mt-3 text-sm leading-7 text-slate-400">{step.text}</p>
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

function Info({
  icon: Icon,
  label,
  value,
}: {
  icon: ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/20 p-4">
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
