"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { Edit3, FolderTree, Plus, Trash2 } from "lucide-react";
import type { Category } from "@/types";
import { deleteAdminCategory, fetchAdminCategories, saveAdminCategory } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState, ErrorState } from "@/components/ui/state";

const fallbackImage = "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=80";

export default function AdminCategoriesPage() {
  const [rows, setRows] = useState<Category[]>([]);
  const [selected, setSelected] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;

    async function loadCategories() {
      setLoading(true);
      setError("");

      try {
        const data = await fetchAdminCategories();
        if (active) setRows(data);
      } catch (loadError) {
        if (active) setError(loadError instanceof Error ? loadError.message : "Unable to load categories.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCategories();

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
      const category = await saveAdminCategory(
        {
          name: String(formData.get("name") ?? ""),
          slug: String(formData.get("slug") ?? ""),
          image: String(formData.get("image") ?? ""),
          description: String(formData.get("description") ?? ""),
          status: String(formData.get("status") ?? "active") as Category["status"],
        },
        selected?.id,
      );

      setRows((current) => {
        const exists = current.some((item) => item.id === category.id);
        return exists ? current.map((item) => (item.id === category.id ? category : item)) : [...current, category];
      });
      setSelected(null);
      event.currentTarget.reset();
      setNotice(selected ? "Category updated." : "Category created.");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Unable to save category.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(category: Category) {
    if (!window.confirm(`Delete ${category.name}? Products will become unassigned.`)) return;
    setError("");
    setNotice("");

    try {
      await deleteAdminCategory(category.id);
      setRows((current) => current.filter((item) => item.id !== category.id));
      setNotice("Category deleted.");
      if (selected?.id === category.id) setSelected(null);
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Unable to delete category.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <Badge tone="gold">Category management</Badge>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">Categories</h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Manage category records with image, status, slug, and product relationships.
          </p>
        </div>
        <Button onClick={() => setSelected(null)}>
          <Plus className="h-4 w-4" />
          Add category
        </Button>
      </div>

      {error ? <ErrorState message={error} /> : null}
      {notice ? <div className="rounded-2xl border border-emerald-400/25 bg-emerald-400/10 p-4 text-sm font-medium text-emerald-100">{notice}</div> : null}

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.045]">
          {loading ? (
            <div className="p-6">
              <div className="h-64 animate-pulse rounded-[24px] bg-white/10" />
            </div>
          ) : rows.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-white/[0.035] text-xs uppercase tracking-[0.18em] text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Category</th>
                    <th className="px-5 py-4">Slug</th>
                    <th className="px-5 py-4">Products</th>
                    <th className="px-5 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {rows.map((category) => (
                    <tr key={category.id}>
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <span className="relative h-12 w-14 overflow-hidden rounded-xl bg-black">
                            <Image alt={category.name} className="object-cover" fill sizes="56px" src={category.image || fallbackImage} />
                          </span>
                          <div>
                            <p className="font-semibold text-white">{category.name}</p>
                            <p className="max-w-xs truncate text-xs text-slate-500">{category.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-slate-400">{category.slug}</td>
                      <td className="px-5 py-4 text-slate-300">{category.productCount ?? 0}</td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-2">
                          <IconButton label="Edit category" icon={<Edit3 className="h-4 w-4" />} onClick={() => setSelected(category)} />
                          <IconButton danger label="Delete category" icon={<Trash2 className="h-4 w-4" />} onClick={() => handleDelete(category)} />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-6">
              <EmptyState title="No categories" description="Create the first catalog category." />
            </div>
          )}
        </section>

        <section className="rounded-[28px] border border-white/10 bg-white/[0.045] p-6">
          <div className="mb-6 flex items-center gap-3">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c9a14a]/12 text-[#f4d98b]">
              <FolderTree className="h-6 w-6" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-white">{selected ? "Edit category" : "Add category"}</h3>
              <p className="text-sm text-slate-500">Saved through Laravel API</p>
            </div>
          </div>
          <form className="space-y-4" key={selected?.id ?? "new"} onSubmit={handleSubmit}>
            <Field defaultValue={selected?.name} label="Name" name="name" placeholder="Engine Parts" required />
            <Field defaultValue={selected?.slug} label="Slug" name="slug" placeholder="engine-parts" />
            <Field defaultValue={selected?.image} label="Image URL" name="image" placeholder="https://..." />
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Status</span>
              <select className="h-12 w-full rounded-2xl border border-white/10 bg-black/25 px-4 text-sm text-white outline-none" defaultValue={selected?.status ?? "active"} name="status">
                <option value="active">Active</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-slate-300">Description</span>
              <textarea className="min-h-28 w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none" defaultValue={selected?.description} name="description" placeholder="Category description" />
            </label>
            <Button className="w-full" disabled={saving} type="submit">{saving ? "Saving..." : "Save category"}</Button>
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
