import Image from "next/image";
import { BadgeCheck, Globe2, MapPin, ShieldCheck, Store } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { createPageMetadata } from "@/lib/seo";
import { Badge } from "@/components/ui/badge";
import { PageTransition, Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata = createPageMetadata({
  title: "About WA Spare Parts",
  description:
    "Learn about WA Spare Parts, a Kuala Lumpur auto parts supplier supporting retail buyers, workshops, wholesale customers, and Malaysia-wide shipping.",
  path: "/about",
  keywords: ["WA Spare Parts", "auto parts Kuala Lumpur", "Malaysia spare parts supplier"],
});

const values = [
  { title: "Trusted sourcing", text: "We focus on clear product information, reliable part identification, and practical fitment support before customers order.", icon: ShieldCheck },
  { title: "Retail clarity", text: "Retail buyers can review pricing, stock status, compatibility notes, and send an order request directly through WhatsApp.", icon: Store },
  { title: "Wholesale support", text: "Workshops, resellers, and fleet operators can request bulk pricing with product needs, quantity, and delivery details.", icon: Globe2 },
  { title: "Malaysia coverage", text: "Our operations are based in Kuala Lumpur, with shipping available across Malaysia for eligible orders.", icon: MapPin },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <section className="relative overflow-hidden pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(201,161,74,0.2),transparent_34%),linear-gradient(180deg,#070b13_0%,#05070c_75%)]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <Reveal>
              <div>
                <Badge tone="gold">About WA Spare Parts</Badge>
                <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl">
                  Your trusted auto parts partner for retail, wholesale, and workshop supply.
                </h1>
                <p className="mt-6 text-lg leading-8 text-slate-300">
                  Based in {siteConfig.location}, WA Spare Parts helps customers find the right automotive
                  spare parts with clear product data, responsive WhatsApp support, and shipping available
                  across {siteConfig.country}.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="relative overflow-hidden rounded-[34px] border border-white/10 bg-black">
                <Image
                  alt="Premium automotive workshop"
                  className="aspect-[4/3] object-cover opacity-80"
                  height={900}
                  src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1400&q=85"
                  width={1200}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070c] via-transparent to-transparent" />
              </div>
            </Reveal>
          </div>

          <section className="mt-20">
            <SectionHeader
              description="Our process is built around accurate product information, direct communication, and dependable order handling."
              eyebrow="Operating principles"
              title="Professional spare parts support for Malaysian buyers and businesses."
            />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Reveal delay={index * 0.05} key={value.title}>
                    <div className="h-full rounded-[26px] border border-white/10 bg-white/[0.045] p-6">
                      <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c9a14a]/12 text-[#f4d98b]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h2 className="text-xl font-semibold text-white">{value.title}</h2>
                      <p className="mt-3 text-sm leading-7 text-slate-400">{value.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </section>

          <section className="mt-20 rounded-[34px] border border-white/10 bg-white/[0.045] p-8 md:p-12">
            <div className="grid gap-8 md:grid-cols-3">
              {[
                ["Retail orders", "WhatsApp-first conversion for individual buyers."],
                ["Wholesale requests", "Dedicated B2B inquiry flow for volume pricing and recurring supply."],
                ["Malaysia shipping", "Shipping is available across Malaysia from our Kuala Lumpur base."],
              ].map(([title, text]) => (
                <div key={title}>
                  <BadgeCheck className="h-7 w-7 text-[#c9a14a]" />
                  <h3 className="mt-4 text-xl font-semibold text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </PageTransition>
  );
}
