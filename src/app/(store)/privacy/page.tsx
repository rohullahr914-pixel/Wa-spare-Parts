import type { Metadata } from "next";
import { siteConfig } from "@/constants/site";
import { Badge } from "@/components/ui/badge";
import { PageTransition } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for WA Spare Parts retail, contact, wholesale, WhatsApp, and shipping request flows.",
};

const sections = [
  ["Information collected", "WA Spare Parts may collect names, phone numbers, email addresses, company details, delivery locations, vehicle information, product needs, quantities, and messages submitted through website forms, WhatsApp, or direct communication."],
  ["How information is used", "Information is used to answer product questions, prepare quotations, confirm fitment, process wholesale requests, arrange shipping across Malaysia, and provide customer support."],
  ["WhatsApp and social links", "When users open WhatsApp, TikTok, or Google Maps links, interaction continues on those third-party platforms and is governed by their own terms and privacy practices."],
  ["Data handling", "Inquiry and admin data is stored in the Laravel backend database. Access should be limited to authorized WA Spare Parts administrators, and production hosting should use secure credentials, backups, and HTTPS."],
  ["Retention", "Customer and wholesale inquiry records may be retained for order support, quotation history, and business administration unless deletion is requested and there is no legitimate reason to keep the information."],
  ["Contact", `Privacy questions can be sent to ${siteConfig.email}. Customers can also contact WA Spare Parts on WhatsApp at ${siteConfig.whatsappNumber}.`],
];

export default function PrivacyPage() {
  return (
    <PageTransition>
      <section className="relative overflow-hidden pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(201,161,74,0.16),transparent_34%),linear-gradient(180deg,#070b13_0%,#05070c_75%)]" />
        <div className="relative mx-auto max-w-4xl px-4 pb-20 sm:px-6 lg:px-8">
          <Badge tone="gold">Privacy</Badge>
          <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl">
            Privacy Policy
          </h1>
          <div className="mt-10 space-y-5">
            {sections.map(([title, body]) => (
              <section className="rounded-[24px] border border-white/10 bg-white/[0.045] p-6" key={title}>
                <h2 className="text-xl font-semibold text-white">{title}</h2>
                <p className="mt-3 text-sm leading-7 text-slate-400">{body}</p>
              </section>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
