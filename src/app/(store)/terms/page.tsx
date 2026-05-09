import type { Metadata } from "next";
import { siteConfig } from "@/constants/site";
import { Badge } from "@/components/ui/badge";
import { PageTransition } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for WA Spare Parts retail, wholesale, inquiry, and shipping flows in Malaysia.",
};

const sections = [
  ["Ordering", "Orders begin through WhatsApp, the contact form, the wholesale form, or direct discussion with the WA Spare Parts team. Availability, final pricing, payment details, and shipping options are confirmed before fulfillment."],
  ["Pricing and payment", "Prices are shown in RM where available. Payment may be arranged by bank transfer, cash, or card depending on the confirmed order. A quotation or confirmation from WA Spare Parts is required before payment is treated as accepted."],
  ["Product fitment", "Customers should provide accurate vehicle make, model, year, variant, SKU, and any part number available. Fitment guidance is provided using available product data, but the customer remains responsible for confirming final suitability before installation."],
  ["Shipping", `Shipping is available across ${siteConfig.country}. Delivery time, cost, courier method, and packaging requirements depend on product size, destination, availability, and confirmed order details.`],
  ["Wholesale requests", "Wholesale submissions are inquiries only. A binding purchase arrangement is created only after WA Spare Parts confirms quotation terms, stock availability, payment terms, delivery details, and any minimum order quantity."],
  ["Returns and issues", "Any shortage, wrong item, damaged package, or fitment concern should be reported promptly with photos, order details, and product information. Resolution depends on supplier terms, product condition, and confirmation by WA Spare Parts."],
  ["Contact", `For order support, contact WA Spare Parts through WhatsApp at ${siteConfig.whatsappNumber} or email ${siteConfig.email}.`],
];

export default function TermsPage() {
  return (
    <PageTransition>
      <LegalPage title="Terms & Conditions" eyebrow="Legal" sections={sections} />
    </PageTransition>
  );
}

function LegalPage({
  eyebrow,
  title,
  sections,
}: {
  eyebrow: string;
  title: string;
  sections: string[][];
}) {
  return (
    <section className="relative overflow-hidden pt-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(201,161,74,0.16),transparent_34%),linear-gradient(180deg,#070b13_0%,#05070c_75%)]" />
      <div className="relative mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
        <Badge tone="gold">{eyebrow}</Badge>
        <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl">{title}</h1>
        <div className="mt-10 space-y-5">
          {sections.map(([sectionTitle, body]) => (
            <section className="rounded-[24px] border border-white/10 bg-white/[0.045] p-6" key={sectionTitle}>
              <h2 className="text-xl font-semibold text-white">{sectionTitle}</h2>
              <p className="mt-3 text-sm leading-7 text-slate-400">{body}</p>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
