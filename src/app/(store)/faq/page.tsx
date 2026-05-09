import type { Metadata } from "next";
import { ChevronDown, MessageCircle } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { createWhatsAppUrl } from "@/lib/whatsapp";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { PageTransition, Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about WA Spare Parts ordering, wholesale, payments, shipping across Malaysia, and fitment support.",
};

const faqs = [
  {
    question: "How do I place an order?",
    answer:
      "Open a product page and tap the WhatsApp order button. The message includes the product name and SKU, so our team can confirm stock, fitment, price, and shipping.",
  },
  {
    question: "Where is WA Spare Parts located?",
    answer:
      `WA Spare Parts is based in ${siteConfig.location}. Customers can use the Google Maps link on the contact page for directions.`,
  },
  {
    question: "Do you ship outside Kuala Lumpur?",
    answer:
      `Yes. Shipping is available across ${siteConfig.country}. Final shipping method, timing, and cost are confirmed before payment.`,
  },
  {
    question: "What payment methods are accepted?",
    answer:
      "Available payment options include bank transfer, cash, and card. The final payment arrangement is confirmed with the order details.",
  },
  {
    question: "Do you offer wholesale pricing?",
    answer:
      "Yes. Workshops, resellers, and fleet operators can submit company details, product needs, quantity, and delivery notes through the wholesale page or WhatsApp.",
  },
  {
    question: "Can I confirm fitment before buying?",
    answer:
      "Yes. Send the product SKU, vehicle make, model, year, variant, and any part number you have. Our team will help confirm the best match before you order.",
  },
];

export default function FAQPage() {
  return (
    <PageTransition>
      <section className="relative overflow-hidden pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(201,161,74,0.18),transparent_34%),linear-gradient(180deg,#070b13_0%,#05070c_75%)]" />
        <div className="relative mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
          <Badge tone="gold">FAQ</Badge>
          <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl">
            Answers for buyers, workshops, and wholesale customers.
          </h1>
          <div className="mt-10 space-y-4">
            {faqs.map((faq, index) => (
              <Reveal delay={index * 0.04} key={faq.question}>
                <details className="group rounded-[24px] border border-white/10 bg-white/[0.045] p-5 open:border-[#c9a14a]/35">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-white">
                    {faq.question}
                    <ChevronDown className="h-5 w-5 shrink-0 text-[#c9a14a] transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-4 text-sm leading-7 text-slate-400">{faq.answer}</p>
                </details>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 rounded-[28px] border border-white/10 bg-white/[0.045] p-6 text-center">
            <h2 className="text-2xl font-semibold text-white">Still need help?</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-400">
              Send your car model, product need, or SKU through WhatsApp for direct support.
            </p>
            <div className="mt-6 flex justify-center">
              <ButtonLink external href={createWhatsAppUrl("Hello WA Spare Parts, I have a question about spare parts. Please help confirm availability, fitment, price, and shipping within Malaysia.")}>
                <MessageCircle className="h-4 w-4" />
                Ask on WhatsApp
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
