"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger";

const variants: Record<Variant, string> = {
  primary:
    "bg-[#c9a14a] text-[#07090f] shadow-[0_18px_40px_rgba(201,161,74,0.22)] hover:bg-[#e0bd67]",
  secondary:
    "border border-white/15 bg-white/8 text-white hover:border-[#c9a14a]/60 hover:bg-white/12",
  ghost: "text-slate-200 hover:bg-white/8 hover:text-white",
  danger: "bg-[#d4212d] text-white hover:bg-[#ef3340]",
};

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#c9a14a]/60 focus:ring-offset-2 focus:ring-offset-[#05070c] disabled:pointer-events-none disabled:opacity-50";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external,
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  ariaLabel?: string;
}) {
  const classes = cn(base, variants[variant], className);

  if (external) {
    return (
      <motion.a
        aria-label={ariaLabel}
        className={classes}
        href={href}
        rel="noopener noreferrer"
        target="_blank"
        whileHover={{ scale: 1.035 }}
        whileTap={{ scale: 0.98 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.div whileHover={{ scale: 1.035 }} whileTap={{ scale: 0.98 }}>
      <Link aria-label={ariaLabel} className={classes} href={href}>
        {children}
      </Link>
    </motion.div>
  );
}

export function Button({
  children,
  variant = "primary",
  className,
  ...props
}: HTMLMotionProps<"button"> & {
  variant?: Variant;
}) {
  return (
    <motion.button
      className={cn(base, variants[variant], className)}
      type={props.type ?? "button"}
      whileHover={{ scale: 1.035 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
