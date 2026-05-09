"use client";

import Image from "next/image";
import Link from "next/link";
import { Lock, Mail, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/state";
import { adminLogin } from "@/lib/api";

export default function AdminLoginPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (!formData.get("email") || !formData.get("password")) {
      setMessage("Please enter an admin email and password.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      await adminLogin(String(formData.get("email")), String(formData.get("password")));
      window.location.href = "/admin";
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Unable to sign in.");
      setStatus("error");
    }
  }

  return (
    <main className="grid min-h-screen bg-[#05070c] lg:grid-cols-[0.95fr_1.05fr]">
      <section className="relative hidden overflow-hidden lg:block">
        <Image
          alt="Premium automotive admin"
          className="object-cover opacity-55"
          fill
          priority
          src="https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=1800&q=85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#05070c] via-[#05070c]/65 to-transparent" />
        <div className="absolute bottom-10 left-10 max-w-md">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#c9a14a]">WA Spare Parts</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight text-white">Admin control center</h1>
          <p className="mt-5 text-base leading-7 text-slate-300">
            Manage products, categories, brands, customer messages, and wholesale requests.
          </p>
        </div>
      </section>
      <section className="flex items-center justify-center px-4 py-12">
        <form className="w-full max-w-md rounded-[32px] border border-white/10 bg-white/[0.045] p-6 shadow-[0_30px_120px_rgba(0,0,0,0.35)] md:p-8" onSubmit={handleSubmit}>
          <Link className="mb-8 flex items-center gap-3" href="/">
            <span className="relative h-14 w-14 overflow-hidden rounded-2xl border border-[#c9a14a]/35">
              <Image alt="WA Spare Parts logo" className="object-cover" fill sizes="56px" src="/images/wa-spare-parts-logo.jpeg" />
            </span>
            <span>
              <span className="block text-sm font-bold uppercase tracking-[0.24em] text-white">WA Admin</span>
              <span className="text-xs text-slate-500">Secure Laravel login</span>
            </span>
          </Link>

          <h2 className="text-3xl font-semibold tracking-tight text-white">Sign in</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Use the seeded development admin account locally. Change the temporary password before production.
          </p>

          <div className="mt-6 space-y-4">
            {status === "error" ? <ErrorState message={message} /> : null}
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Admin email</span>
              <span className="relative block">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  className="h-12 w-full rounded-2xl border border-white/10 bg-black/25 pl-11 pr-4 text-sm text-white outline-none focus:border-[#c9a14a]/60"
                  defaultValue="nasrullah0201@icloud.com"
                  name="email"
                  placeholder="nasrullah0201@icloud.com"
                  type="email"
                />
              </span>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Password</span>
              <span className="relative block">
                <Lock className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <input
                  className="h-12 w-full rounded-2xl border border-white/10 bg-black/25 pl-11 pr-4 text-sm text-white outline-none focus:border-[#c9a14a]/60"
                  defaultValue="ChangeMeDevOnly!2026"
                  name="password"
                  placeholder="Temporary development password"
                  type="password"
                />
              </span>
            </label>
            <Button className="w-full" disabled={status === "loading"} type="submit">
              <ShieldCheck className="h-4 w-4" />
              {status === "loading" ? "Signing in..." : "Enter dashboard"}
            </Button>
          </div>
        </form>
      </section>
    </main>
  );
}
