"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/state";
import { submitContactMessage } from "@/lib/api";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const required = ["name", "phone", "message"];
    const missing = required.some((key) => !String(formData.get(key) ?? "").trim());

    if (missing) {
      setMessage("Please add your name, phone number, and message before submitting.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      await submitContactMessage({
        name: String(formData.get("name") ?? ""),
        phone: String(formData.get("phone") ?? ""),
        email: String(formData.get("email") ?? ""),
        subject: String(formData.get("subject") ?? "Website contact"),
        message: String(formData.get("message") ?? ""),
      });
      event.currentTarget.reset();
      setStatus("success");
      setMessage("Message sent. Our team will follow up shortly.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to submit your message right now.");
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
        <Field label="Name" name="name" placeholder="Your name" />
        <Field label="Phone" name="phone" placeholder="+60" />
      </div>
      <Field label="Email" name="email" placeholder="you@example.com" type="email" />
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-slate-300">Message</span>
        <textarea
          className="min-h-36 w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#c9a14a]/60"
          name="message"
          placeholder="Tell us the product, SKU, car model, or question."
        />
      </label>
      <Button className="w-full" disabled={status === "loading"} type="submit">
        <Send className="h-4 w-4" />
        {status === "loading" ? "Sending..." : "Send message"}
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
