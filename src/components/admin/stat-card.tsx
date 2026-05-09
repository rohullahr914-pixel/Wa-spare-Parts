"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

export function StatCard({
  label,
  value,
  icon,
  helper,
  delay = 0,
}: {
  label: string;
  value: string | number;
  icon: ReactNode;
  helper: string;
  delay?: number;
}) {
  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className="rounded-[26px] border border-white/10 bg-white/[0.045] p-6 shadow-[0_20px_70px_rgba(0,0,0,0.22)]"
      initial={{ opacity: 0, y: 16 }}
      transition={{ delay, duration: 0.42 }}
      whileHover={{ y: -4 }}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-500">{label}</p>
          <p className="mt-3 text-3xl font-semibold text-white">{value}</p>
          <p className="mt-2 text-sm text-slate-400">{helper}</p>
        </div>
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c9a14a]/12 text-[#f4d98b]">
          {icon}
        </span>
      </div>
    </motion.div>
  );
}
