"use client";

import { Edit3, Plus, Tags, Trash2 } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import type { Brand } from "@/types";
import { deleteAdminBrand, fetchAdminBrands, saveAdminBrand } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState, ErrorState } from "@/components/ui/state";

export default function AdminBrandsPage() {
  const [rows, setRows] = useState<Brand[]>([]);
  const [selected, setSelected] = useState<Brand | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;

    async function loadBrands() {
      setLoading(true);
      setError("");

      try {
        const data = await fetchAdminBrands();
        if (active) setRows(data);
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : "Unable to load brands.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadBrands();

    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setSaving(true);
    setError("");
    setNotice("");

    try {
      const brand = await saveAdminBrand(
        {
          name: String(formData.get("name") ?? ""),
          slug: String(formData.get("slug") ?? ""),
          logo: String(formData.get("logo") ?? ""),
          status: String(formData.get("status") ?? "active") as Brand["status"],
        },
        selected?.id,
      );

      setRows((current) => {
        const exists = current.some((item) => item.id === brand.id);
        return exists ? current.map((item) => (item.id === brand.id ? brand : item)) : [...current, brand];
      });
      setSelected(null);
      event.currentTarget.reset();
      setNotice(selected ? "Brand updated." : "Brand created.");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Unable to save brand.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(brand: Brand) {
    if (!window.confirm(`Delete ${brand.name}? Products will become unassigned.`)) return;
    setError("");
    setNotice("");

    try {
      await deleteAdminBrand(brand.id);
      setRows((current) => current.filter((item) => item.id !== brand.id));
      setNotice("Brand deleted.");
      if (selected?.id === brand.id) setSelected(null);
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Unable to delete brand.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <Badge tone="gold">Brand management</Badge>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">Brands</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Manage brand records with name, slug, logo text, and status.
          </p>
        </div>
        <Button onClick={() => setSelected(null)}>
          <Plus className="h-4 w-4" />
          Add brand
        </Button>
      </div>

      {error ? <ErrorState message={error} /> : null}
      {notice ? <div className="rounded-2xl border border-emerald-400/25 bg-emerald-400/10 p-4 text-sm font-medium text-emerald-100">{notice}</div> : null}

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <section className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.045]">
          {loading ? (
            <div className="p-6">
              <div className="h-64 animate-pulse rounded-[24px] bg-white/10" />
            </div>
          ) : rows.length ? (
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              {rows.map((brand) => (
                <div className="rounded-[24px] border border-white/10 bg-black/20 p-5" key={brand.id}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-24 flex-1 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.045]">
                      <span className="text-lg font-black tracking-[0.22em] text-white">{brand.logo || brand.name}</span>
                    </div>
                    <div className="flex gap-2">
                      <IconButton label="Edit brand" icon={<Edit3 className="h-4 w-4" />} onClick={() => setSelected(brand)} />
                      <IconButton danger label="Delete brand" icon={<Trash2 className="h-4 w-4" />} onClick={() => handleDelete(brand)} />
                    </div>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-white">{brand.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{brand.slug}</p>
                  <Badge className="mt-4">{brand.productCount ?? 0} products</Badge>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-6">
              <EmptyState title="No brands" description="Create the first supplier brand." />
            </div>
          )}
        </section>

        <section className="rounded-[28px] border border-white/10 bg-white/[0.045] p-6">
          <div className="mb-6 flex items-center gap-3">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c9a14a]/12 text-[#f4d98b]">
              <Tags className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-white">{selected ? "Edit brand" : "Add brand"}</h3>
              <p className="text-sm text-slate-500">Saved through Laravel API</p>
            </div>
          </div>
          <form className="space-y-4" key={selected?.id ?? "new"} onSubmit={handleSubmit}>
            <Field defaultValue={selected?.name} label="Brand name" name="name" placeholder="Bosch" required />
            <Field defaultValue={selected?.slug} label="Slug" name="slug" placeholder="bosch" />
            <Field defaultValue={selected?.logo} label="Logo text or URL" name="logo" placeholder="BOSCH" />
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Status</span>
              <select className="h-12 w-full rounded-2xl border border-white/10 bg-black/25 px-4 text-sm text-white outline-none" defaultValue={selected?.status ?? "active"} name="status">
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </label>
            <Button className="w-full" disabled={saving} type="submit">{saving ? "Saving..." : "Save brand"}</Button>
          </form>
        </section>
      </div>
    </div>
  );
}

function Field({ label, placeholder, name, defaultValue, required }: { label: string; placeholder: string; name: string; defaultValue?: string; required?: boolean }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-300">{label}</span>
      <input className="h-12 w-full rounded-2xl border border-white/10 bg-black/25 px-4 text-sm text-white outline-none" defaultValue={defaultValue} name={name} placeholder={placeholder} required={required} />
    </label>
  );
}

function IconButton({ label, icon, danger, onClick }: { label: string; icon: ReactNode; danger?: boolean; onClick: () => void }) {
  return (
    <button
      aria-label={label}
      className={danger ? "inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d4212d]/30 bg-[#d4212d]/10 text-red-100" : "inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/8 text-slate-200"}
      onClick={onClick}
      type="button"
    >
      {icon}
    </button>
  );
}
