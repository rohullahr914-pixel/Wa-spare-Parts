"use client";

import { Building2, FolderTree, Inbox, Package, Tags } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product, WholesaleRequest } from "@/types";
import { fetchAdminDashboard, fetchAdminProducts, fetchAdminWholesaleRequests } from "@/lib/api";
import { StatCard } from "@/components/admin/stat-card";
import { Badge } from "@/components/ui/badge";
import { EmptyState, ErrorState } from "@/components/ui/state";

type DashboardStats = {
  products: number;
  lowStock: number;
  categories: number;
  brands: number;
  contactMessages: number;
  wholesaleRequests: number;
};

const emptyStats: DashboardStats = {
  products: 0,
  lowStock: 0,
  categories: 0,
  brands: 0,
  contactMessages: 0,
  wholesaleRequests: 0,
};

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(emptyStats);
  const [products, setProducts] = useState<Product[]>([]);
  const [wholesaleRequests, setWholesaleRequests] = useState<WholesaleRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      setLoading(true);
      setError("");

      try {
        const [dashboardData, productData, wholesaleData] = await Promise.all([
          fetchAdminDashboard(),
          fetchAdminProducts(),
          fetchAdminWholesaleRequests(),
        ]);

        if (!active) return;
        setStats(dashboardData);
        setProducts(productData);
        setWholesaleRequests(wholesaleData);
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : "Unable to load dashboard data.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <Badge tone="gold">Overview</Badge>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Dashboard overview
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Live admin workspace for inventory, categories, brands, wholesale requests, contact messages, and settings.
          </p>
        </div>
        <Link
          className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/10 bg-white/8 px-5 text-sm font-semibold text-white transition hover:border-[#c9a14a]/45"
          href="/shop"
        >
          View storefront
        </Link>
      </div>

      {error ? <ErrorState message={error} /> : null}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard delay={0} helper={`${stats.lowStock} low stock alerts`} icon={<Package className="h-6 w-6" />} label="Total products" value={loading ? "..." : stats.products} />
        <StatCard delay={0.05} helper="Catalog taxonomy" icon={<FolderTree className="h-6 w-6" />} label="Categories" value={loading ? "..." : stats.categories} />
        <StatCard delay={0.1} helper="Supplier brands" icon={<Tags className="h-6 w-6" />} label="Brands" value={loading ? "..." : stats.brands} />
        <StatCard delay={0.15} helper={`${stats.wholesaleRequests} wholesale requests`} icon={<Inbox className="h-6 w-6" />} label="Inquiries" value={loading ? "..." : stats.contactMessages + stats.wholesaleRequests} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.045]">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div>
              <h3 className="text-lg font-semibold text-white">Recent products</h3>
              <p className="text-sm text-slate-500">Database product rows</p>
            </div>
            <Link className="text-sm font-semibold text-[#f4d98b]" href="/admin/products">
              Manage
            </Link>
          </div>
          {loading ? (
            <div className="p-5">
              <div className="h-48 animate-pulse rounded-[22px] bg-white/10" />
            </div>
          ) : products.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="bg-white/[0.035] text-xs uppercase tracking-[0.18em] text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Product</th>
                    <th className="px-5 py-4">SKU</th>
                    <th className="px-5 py-4">RM</th>
                    <th className="px-5 py-4">Stock</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {products.slice(0, 5).map((product) => (
                    <tr key={product.id}>
                      <td className="px-5 py-4 font-semibold text-white">{product.name}</td>
                      <td className="px-5 py-4 text-slate-400">{product.sku}</td>
                      <td className="px-5 py-4 text-slate-300">RM {product.priceRM}</td>
                      <td className="px-5 py-4">
                        <Badge tone={product.stockStatus === "in-stock" ? "green" : "gold"}>{product.stockStatus}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-5">
              <EmptyState title="No products yet" description="Create products from the product management page." />
            </div>
          )}
        </section>

        <section className="rounded-[28px] border border-white/10 bg-white/[0.045] p-5">
          <div className="mb-5 flex items-center gap-3">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c9a14a]/12 text-[#f4d98b]">
              <Building2 className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-white">Wholesale pipeline</h3>
              <p className="text-sm text-slate-500">Latest B2B requests</p>
            </div>
          </div>
          {loading ? (
            <div className="h-48 animate-pulse rounded-[22px] bg-white/10" />
          ) : wholesaleRequests.length ? (
            <div className="space-y-3">
              {wholesaleRequests.slice(0, 4).map((request) => (
                <div className="rounded-2xl border border-white/10 bg-black/20 p-4" key={request.id}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-white">{request.companyName}</p>
                      <p className="mt-1 text-sm text-slate-400">{request.productNeed}</p>
                    </div>
                    <Badge tone={request.status === "new" ? "gold" : "green"}>{request.status}</Badge>
                  </div>
                  <p className="mt-3 text-xs text-slate-500">Quantity: {request.quantity}</p>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState title="No B2B requests" description="Wholesale requests will appear here after submission." />
          )}
        </section>
      </div>
    </div>
  );
}
