import { BadgeCheck, CreditCard, MessageCircle, ShieldCheck, Truck } from "lucide-react";

const badges = [
  { label: "WhatsApp order support", icon: MessageCircle },
  { label: "Retail and wholesale ready", icon: BadgeCheck },
  { label: "Bank transfer, cash, card", icon: CreditCard },
  { label: "Shipping across Malaysia", icon: Truck },
  { label: "Fitment-first assistance", icon: ShieldCheck },
];

export function TrustBadges() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {badges.map((badge) => {
        const Icon = badge.icon;
        return (
          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.045] p-4" key={badge.label}>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#c9a14a]/12 text-[#f4d98b]">
              <Icon className="h-5 w-5" />
            </span>
            <p className="text-sm font-semibold text-slate-200">{badge.label}</p>
          </div>
        );
      })}
    </div>
  );
}
