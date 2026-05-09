"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/state";
import { submitWholesaleRequest } from "@/lib/api";

export function WholesaleForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const required = ["companyName", "contactName", "phone", "productNeed", "quantity"];
    const missing = required.some((key) => !String(formData.get(key) ?? "").trim());

    if (missing) {
      setMessage("Please complete the required wholesale request fields before submitting.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      await submitWholesaleRequest({
        companyName: String(formData.get("companyName") ?? ""),
        contactName: String(formData.get("contactName") ?? ""),
        phone: String(formData.get("phone") ?? ""),
        email: String(formData.get("email") ?? ""),
        productNeed: String(formData.get("productNeed") ?? ""),
        quantity: Number(formData.get("quantity") ?? 1),
        message: String(formData.get("message") ?? ""),
      });
      event.currentTarget.reset();
      setStatus("success");
      setMessage("Wholesale request sent. Our team will review it and respond with availability or pricing.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to submit the wholesale request right now.");
    }
  }

  return (
    <form className="space-y-4 rounded-[30px] border border-white/10 bg-white/[0.045] p-5 md:p-6" onSubmit={handleSubmit}>
      {status === "error" ? <ErrorState message={message} /> : null}
      {status === "success" ? (
        <div className="rounded-2xl border border-emerald-400/25 bg-emerald-400/10 p-4 text-sm font-medium text-emerald-100">
          {message}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Company name" name="companyName" placeholder="Company Sdn Bhd" />
        <Field label="Contact person" name="contactName" placeholder="Full name" />
        <Field label="Phone" name="phone" placeholder="+60" />
        <Field label="Email" name="email" placeholder="procurement@example.com" type="email" />
      </div>
      <Field label="Product need" name="productNeed" placeholder="Brake pads, filters, engine parts" />
      <div className="grid gap-4 sm:grid-cols-[0.55fr_1.45fr]">
        <Field label="Quantity" name="quantity" placeholder="100" type="number" />
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-300">Message</span>
          <textarea
            className="min-h-28 w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#c9a14a]/60"
            name="message"
            placeholder="Tell us your delivery needs, monthly demand, or preferred brands."
          />
        </label>
      </div>
      <Button className="w-full" disabled={status === "loading"} type="submit">
        <Send className="h-4 w-4" />
        {status === "loading" ? "Submitting..." : "Submit wholesale request"}
      </Button>
    </form>
  );
}

function Field({
  label,
  name,
  placeholder,
  type = "text",
}: {
  label: string;
  name: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-300">{label}</span>
      <input
        className="h-12 w-full rounded-2xl border border-white/10 bg-black/25 px-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#c9a14a]/60"
        name={name}
        placeholder={placeholder}
        type={type}
      />
    </label>
  );
}
