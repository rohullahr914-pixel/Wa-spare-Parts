import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "gold" | "red" | "green";
  className?: string;
}) {
  const tones = {
    neutral: "border-white/10 bg-white/8 text-slate-200",
    gold: "border-[#c9a14a]/35 bg-[#c9a14a]/12 text-[#f4d98b]",
    red: "border-[#d4212d]/35 bg-[#d4212d]/12 text-[#ffb3b7]",
    green: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
