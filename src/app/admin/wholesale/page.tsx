"use client";

import { Building2, Mail, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import type { WholesaleRequest } from "@/types";
import { fetchAdminWholesaleRequests, updateAdminWholesaleRequest } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { EmptyState, ErrorState } from "@/components/ui/state";

export default function AdminWholesalePage() {
  const [rows, setRows] = useState<WholesaleRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadRequests() {
      setLoading(true);
      setError("");

      try {
        const data = await fetchAdminWholesaleRequests();
        if (active) setRows(data);
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : "Unable to load wholesale requests.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadRequests();

    return () => {
      active = false;
    };
  }, []);

  async function changeStatus(request: WholesaleRequest, status: WholesaleRequest["status"]) {
    setError("");

    try {
      const updated = await updateAdminWholesaleRequest(request.id, status);
      setRows((current) => current.map((item) => (item.id === updated.id ? updated : item)));
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "Unable to update request status.");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <Badge tone="gold">Wholesale requests</Badge>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
          B2B request pipeline
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          Review company details, product needs, quantities, and request status from Laravel.
        </p>
      </div>

      {error ? <ErrorState message={error} /> : null}

      {loading ? (
        <div className="rounded-[28px] border border-white/10 bg-white/[0.045] p-6">
          <div className="h-64 animate-pulse rounded-[24px] bg-white/10" />
        </div>
      ) : rows.length ? (
        <div className="grid gap-5">
          {rows.map((request) => (
            <article className="rounded-[28px] border border-white/10 bg-white/[0.045] p-5 md:p-6" key={request.id}>
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c9a14a]/12 text-[#f4d98b]">
                      <Building2 className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="text-xl font-semibold text-white">{request.companyName}</h3>
                      <p className="text-sm text-slate-500">Contact: {request.contactName}</p>
                    </div>
                  </div>
                  <p className="max-w-3xl text-sm leading-7 text-slate-300">{request.message || "No extra message provided."}</p>
                </div>
                <select
                  className="h-10 rounded-full border border-white/10 bg-[#070b13] px-3 text-xs font-semibold text-white outline-none"
                  onChange={(event) => changeStatus(request, event.target.value as WholesaleRequest["status"])}
                  value={request.status}
                >
                  <option value="new">new</option>
                  <option value="in-review">in-review</option>
                  <option value="quoted">quoted</option>
                  <option value="closed">closed</option>
                </select>
              </div>
              <div className="mt-5 grid gap-3 md:grid-cols-4">
                <Info label="Product need" value={request.productNeed} />
                <Info label="Quantity" value={String(request.quantity)} />
                <Info icon={<Phone className="h-4 w-4" />} label="Phone" value={request.phone} />
                <Info icon={<Mail className="h-4 w-4" />} label="Email" value={request.email || "Not provided"} />
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState title="No wholesale requests" description="New B2B form submissions will appear here." />
      )}
    </div>
  );
}

function Info({ label, value, icon }: { label: string; value: string; icon?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
      <p className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-slate-500">
        {icon}
        {label}
      </p>
      <p className="mt-2 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}
