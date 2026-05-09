"use client";

import { Mail, MessageSquare, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import type { Inquiry } from "@/types";
import { fetchAdminContactMessages, updateAdminContactMessage } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { EmptyState, ErrorState } from "@/components/ui/state";

export default function AdminMessagesPage() {
  const [rows, setRows] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadMessages() {
      setLoading(true);
      setError("");

      try {
        const data = await fetchAdminContactMessages();
        if (active) setRows(data);
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : "Unable to load contact messages.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadMessages();

    return () => {
      active = false;
    };
  }, []);

  async function changeStatus(message: Inquiry, status: Inquiry["status"]) {
    setError("");

    try {
      const updated = await updateAdminContactMessage(message.id, status);
      setRows((current) => current.map((item) => (item.id === updated.id ? updated : item)));
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "Unable to update message status.");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="gold">Contact messages</Badge>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
          Customer inquiries
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          Review contact form submissions stored in the Laravel database.
        </p>
      </div>

      {error ? <ErrorState message={error} /> : null}

      <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.045]">
        {loading ? (
          <div className="p-6">
            <div className="h-64 animate-pulse rounded-[24px] bg-white/10" />
          </div>
        ) : rows.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-white/[0.035] text-xs uppercase tracking-[0.18em] text-slate-500">
                <tr>
                  <th className="px-5 py-4">Sender</th>
                  <th className="px-5 py-4">Contact</th>
                  <th className="px-5 py-4">Subject</th>
                  <th className="px-5 py-4">Message</th>
                  <th className="px-5 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {rows.map((inquiry) => (
                  <tr key={inquiry.id}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#c9a14a]/12 text-[#f4d98b]">
                          <MessageSquare className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="font-semibold text-white">{inquiry.name}</p>
                          <p className="text-xs text-slate-500">{new Date(inquiry.createdAt).toLocaleString("en-MY")}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <p className="flex items-center gap-2 text-slate-300">
                        <Phone className="h-4 w-4 text-slate-500" />
                        {inquiry.phone || "Not provided"}
                      </p>
                      <p className="mt-1 flex items-center gap-2 text-slate-500">
                        <Mail className="h-4 w-4" />
                        {inquiry.email || "Not provided"}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-slate-300">{inquiry.subject || "General inquiry"}</td>
                    <td className="max-w-md px-5 py-4 text-slate-400">{inquiry.message}</td>
                    <td className="px-5 py-4">
                      <select
                        className="h-10 rounded-full border border-white/10 bg-[#070b13] px-3 text-xs font-semibold text-white outline-none"
                        onChange={(event) => changeStatus(inquiry, event.target.value as Inquiry["status"])}
                        value={inquiry.status}
                      >
                        <option value="new">new</option>
                        <option value="in-review">in-review</option>
                        <option value="resolved">resolved</option>
                        <option value="closed">closed</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-6">
            <EmptyState title="No contact messages" description="New contact form submissions will appear here." />
          </div>
        )}
      </div>
    </div>
  );
}
