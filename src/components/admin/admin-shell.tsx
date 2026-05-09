"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import {
  BarChart3,
  Building2,
  FolderTree,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Settings,
  Shield,
  Tags,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { adminLogout, adminMe, clearAdminToken, getAdminToken } from "@/lib/api";

const adminLinks = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Categories", href: "/admin/categories", icon: FolderTree },
  { label: "Brands", href: "/admin/brands", icon: Tags },
  { label: "Wholesale", href: "/admin/wholesale", icon: Building2 },
  { label: "Messages", href: "/admin/messages", icon: Inbox },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [checking, setChecking] = useState(pathname !== "/admin/login");

  useEffect(() => {
    let active = true;

    async function verifyAdmin() {
      if (pathname === "/admin/login") {
        setChecking(false);
        return;
      }

      const token = getAdminToken();

      if (!token) {
        router.replace("/admin/login");
        return;
      }

      try {
        await adminMe();
      } catch {
        clearAdminToken();
        router.replace("/admin/login");
        return;
      }

      if (active) {
        setChecking(false);
      }
    }

    verifyAdmin();

    return () => {
      active = false;
    };
  }, [pathname, router]);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  async function handleSignOut() {
    await adminLogout();
    router.replace("/admin/login");
  }

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#05070c] px-4 text-center text-white">
        <div className="rounded-[28px] border border-white/10 bg-white/[0.045] p-6">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#c9a14a]">Admin control</p>
          <p className="mt-3 text-sm text-slate-300">Checking admin access...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05070c] text-white">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-white/10 bg-[#080d16]/95 p-5 backdrop-blur-xl lg:block">
        <SidebarContent onSignOut={handleSignOut} />
      </aside>

      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#05070c]/85 px-4 py-4 backdrop-blur-xl lg:ml-72 lg:px-8">
        <div className="flex items-center justify-between">
          <button
            aria-label="Open admin navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/8 lg:hidden"
            onClick={() => setOpen(true)}
            type="button"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="hidden lg:block">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#c9a14a]">Admin control</p>
            <h1 className="mt-1 text-xl font-semibold text-white">WA Spare Parts Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-white">Admin profile</p>
              <p className="text-xs text-slate-500">Owner access</p>
            </div>
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#c9a14a]/30 bg-[#c9a14a]/12 text-[#f4d98b]">
              <Shield className="h-5 w-5" />
            </span>
          </div>
        </div>
      </header>

      <main className="lg:ml-72">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</div>
      </main>

      <AnimatePresence>
        {open ? (
          <motion.div
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
          >
            <motion.aside
              animate={{ x: 0 }}
              className="h-full w-[min(86vw,320px)] border-r border-white/10 bg-[#080d16] p-5"
              exit={{ x: "-100%" }}
              initial={{ x: "-100%" }}
            >
              <div className="mb-5 flex justify-end">
                <button
                  aria-label="Close admin navigation"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/8"
                  onClick={() => setOpen(false)}
                  type="button"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <SidebarContent onNavigate={() => setOpen(false)} onSignOut={handleSignOut} />
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function SidebarContent({ onNavigate, onSignOut }: { onNavigate?: () => void; onSignOut?: () => void }) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col">
      <Link className="mb-8 flex items-center gap-3" href="/admin" onClick={onNavigate}>
        <span className="relative h-12 w-12 overflow-hidden rounded-2xl border border-[#c9a14a]/35">
          <Image alt="WA Spare Parts logo" className="object-cover" fill sizes="48px" src="/images/wa-spare-parts-logo.jpeg" />
        </span>
        <span>
          <span className="block text-sm font-bold uppercase tracking-[0.22em] text-white">WA Admin</span>
          <span className="text-xs text-slate-500">Database-ready UI</span>
        </span>
      </Link>

      <nav className="space-y-2">
        {adminLinks.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-slate-400 transition hover:bg-white/8 hover:text-white",
                active && "bg-[#c9a14a]/12 text-[#f4d98b]",
              )}
              href={item.href}
              key={item.href}
              onClick={onNavigate}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-[24px] border border-white/10 bg-white/[0.045] p-4">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#c9a14a]/12 text-[#f4d98b]">
            <BarChart3 className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">Live API mode</p>
            <p className="text-xs text-slate-500">Laravel connected</p>
          </div>
        </div>
      </div>

      <button
        className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 px-4 py-3 text-sm font-semibold text-slate-400 transition hover:bg-white/8 hover:text-white"
        onClick={() => {
          onNavigate?.();
          onSignOut?.();
        }}
        type="button"
      >
        <LogOut className="h-5 w-5" />
        Sign out
      </button>
    </div>
  );
}
