"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Edit3, Plus, Search, Trash2, UploadCloud } from "lucide-react";
import type { Brand, Category, Product, StockStatus } from "@/types";
import {
  createAdminProduct,
  deleteAdminProduct,
  fetchAdminBrands,
  fetchAdminCategories,
  fetchAdminProducts,
  updateAdminProduct,
} from "@/lib/api";
import { formatRM } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState, ErrorState } from "@/components/ui/state";
import { Modal } from "@/components/ui/modal";

export function ProductManagement({
  products,
  categories,
  brands,
}: {
  products: Product[];
  categories: Category[];
  brands: Brand[];
}) {
  const [rows, setRows] = useState(products);
  const [categoryRows, setCategoryRows] = useState(categories);
  const [brandRows, setBrandRows] = useState(brands);
  const [query, setQuery] = useState("");
  const [modalMode, setModalMode] = useState<"add" | "edit" | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      setLoading(true);
      setError("");

      try {
        const [productData, categoryData, brandData] = await Promise.all([
          fetchAdminProducts(),
          fetchAdminCategories(),
          fetchAdminBrands(),
        ]);

        if (!active) return;
        setRows(productData);
        setCategoryRows(categoryData);
        setBrandRows(brandData);
      } catch (loadError) {
        if (!active) return;
        setError(loadError instanceof Error ? loadError.message : "Unable to load products from Laravel.");
      } finally {
        if (active) setLoading(false);
      }
    }

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  const categoryById = useMemo(() => Object.fromEntries(categoryRows.map((item) => [item.id, item])), [categoryRows]);
  const brandById = useMemo(() => Object.fromEntries(brandRows.map((item) => [item.id, item])), [brandRows]);

  const filteredRows = useMemo(() => {
    const normalized = query.toLowerCase().trim();
    if (!normalized) return rows;
    return rows.filter((product) =>
      [product.name, product.sku, categoryById[product.categoryId]?.name, brandById[product.brandId]?.name]
        .join(" ")
        .toLowerCase()
        .includes(normalized),
    );
  }, [brandById, categoryById, query, rows]);

  function openAdd() {
    setSelectedProduct(null);
    setError("");
    setNotice("");
    setModalMode("add");
  }

  function openEdit(product: Product) {
    setSelectedProduct(product);
    setError("");
    setNotice("");
    setModalMode("edit");
  }

  async function handleDelete(product: Product) {
    if (!window.confirm(`Delete ${product.name}?`)) return;

    setError("");
    setNotice("");

    try {
      await deleteAdminProduct(product.id);
      setRows((current) => current.filter((item) => item.id !== product.id));
      setNotice("Product deleted.");
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Unable to delete product.");
    }
  }

  async function handleSave(formData: FormData) {
    setSaving(true);
    setError("");
    setNotice("");

    try {
      const savedProduct =
        modalMode === "edit" && selectedProduct
          ? await updateAdminProduct(selectedProduct.id, formData)
          : await createAdminProduct(formData);

      setRows((current) => {
        const exists = current.some((item) => item.id === savedProduct.id);
        return exists ? current.map((item) => (item.id === savedProduct.id ? savedProduct : item)) : [savedProduct, ...current];
      });
      setNotice(modalMode === "edit" ? "Product updated." : "Product created.");
      setModalMode(null);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Unable to save product.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <Badge tone="gold">Product management</Badge>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
            Products
          </h2>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Add, edit, delete, upload images, and publish product rows through the Laravel API.
          </p>
        </div>
        <Button onClick={openAdd}>
          <Plus className="h-4 w-4" />
          Add product
        </Button>
      </div>

      {error ? <ErrorState message={error} /> : null}
      {notice ? (
        <div className="rounded-2xl border border-emerald-400/25 bg-emerald-400/10 p-4 text-sm font-medium text-emerald-100">
          {notice}
        </div>
      ) : null}

      <div className="flex flex-col gap-4 rounded-[24px] border border-white/10 bg-white/[0.045] p-4 sm:flex-row sm:items-center sm:justify-between">
        <label className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            className="h-12 w-full rounded-2xl border border-white/10 bg-black/25 pl-11 pr-4 text-sm text-white outline-none focus:border-[#c9a14a]/60"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search product, SKU, brand, category"
            value={query}
          />
        </label>
        <p className="text-sm text-slate-400">{loading ? "Loading..." : `${filteredRows.length} records`}</p>
      </div>

      <div className="overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.045]">
        {loading ? (
          <div className="p-6">
            <div className="h-64 animate-pulse rounded-[24px] bg-white/10" />
          </div>
        ) : filteredRows.length ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-left text-sm">
              <thead className="bg-white/[0.035] text-xs uppercase tracking-[0.18em] text-slate-500">
                <tr>
                  <th className="px-5 py-4">Product</th>
                  <th className="px-5 py-4">SKU</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Brand</th>
                  <th className="px-5 py-4">Price</th>
                  <th className="px-5 py-4">Stock</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filteredRows.map((product) => (
                  <tr key={product.id}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <span className="relative h-12 w-14 overflow-hidden rounded-xl bg-black">
                          <Image alt={product.name} className="object-cover" fill sizes="56px" src={product.images[0]} />
                        </span>
                        <div>
                          <p className="font-semibold text-white">{product.name}</p>
                          <p className="text-xs text-slate-500">{product.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-300">{product.sku}</td>
                    <td className="px-5 py-4 text-slate-400">{categoryById[product.categoryId]?.name ?? "Unassigned"}</td>
                    <td className="px-5 py-4 text-slate-400">{brandById[product.brandId]?.name ?? "Unassigned"}</td>
                    <td className="px-5 py-4 font-semibold text-white">{formatRM(product.priceRM)}</td>
                    <td className="px-5 py-4">
                      <Badge tone={product.stockStatus === "in-stock" ? "green" : "gold"}>{product.stockStatus}</Badge>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          aria-label={`Edit ${product.name}`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/8 text-slate-200 transition hover:border-[#c9a14a]/45"
                          onClick={() => openEdit(product)}
                          type="button"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          aria-label={`Delete ${product.name}`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d4212d]/30 bg-[#d4212d]/10 text-red-100 transition hover:bg-[#d4212d]/20"
                          onClick={() => handleDelete(product)}
                          type="button"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-6">
            <EmptyState title="No product records" description="Add a product or adjust your search." />
          </div>
        )}
      </div>

      <Modal
        onClose={() => setModalMode(null)}
        open={Boolean(modalMode)}
        title={modalMode === "edit" ? "Edit product" : "Add product"}
      >
        <ProductForm
          brands={brandRows}
          categories={categoryRows}
          onCancel={() => setModalMode(null)}
          onSave={handleSave}
          product={selectedProduct}
          saving={saving}
        />
      </Modal>
    </div>
  );
}

function ProductForm({
  product,
  categories,
  brands,
  onSave,
  onCancel,
  saving,
}: {
  product: Product | null;
  categories: Category[];
  brands: Brand[];
  onSave: (formData: FormData) => Promise<void>;
  onCancel: () => void;
  saving: boolean;
}) {
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    await onSave(new FormData(event.currentTarget));
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field defaultValue={product?.name} label="Product name" name="name" placeholder="Brake Pads" required />
        <Field defaultValue={product?.sku} label="SKU" name="sku" placeholder="WA-BRK-1001" required />
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-300">Category</span>
          <select
            className="h-12 w-full rounded-2xl border border-white/10 bg-black/25 px-4 text-sm text-white outline-none"
            defaultValue={product?.categoryId ?? ""}
            name="category_id"
          >
            <option value="">Unassigned</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-300">Brand</span>
          <select
            className="h-12 w-full rounded-2xl border border-white/10 bg-black/25 px-4 text-sm text-white outline-none"
            defaultValue={product?.brandId ?? ""}
            name="brand_id"
          >
            <option value="">Unassigned</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>
        </label>
        <Field defaultValue={product?.priceRM} label="Price RM" name="price_rm" placeholder="285" required type="number" />
        <Field defaultValue={product?.priceUSD} label="Price USD" name="price_usd" placeholder="61" type="number" />
        <Field defaultValue={product?.quantity} label="Quantity" name="quantity" placeholder="42" type="number" />
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-300">Stock status</span>
          <select
            className="h-12 w-full rounded-2xl border border-white/10 bg-black/25 px-4 text-sm text-white outline-none"
            defaultValue={product?.stockStatus ?? "in-stock"}
            name="stock_status"
          >
            {(["in-stock", "low-stock", "out-of-stock", "preorder"] as StockStatus[]).map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
        <Field defaultValue={product?.carModels.join(", ")} label="Car models" name="car_models" placeholder="Honda Civic, Toyota Vios" />
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-300">Status</span>
          <select
            className="h-12 w-full rounded-2xl border border-white/10 bg-black/25 px-4 text-sm text-white outline-none"
            defaultValue={product?.status ?? "active"}
            name="status"
          >
            <option value="active">Active</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
        </label>
      </div>
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-slate-300">Description</span>
        <textarea
          className="min-h-28 w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white outline-none"
          defaultValue={product?.description}
          name="description"
          placeholder="Product description"
        />
      </label>
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-slate-300">Specifications JSON</span>
        <textarea
          className="min-h-28 w-full rounded-2xl border border-white/10 bg-black/25 px-4 py-3 font-mono text-xs text-white outline-none"
          defaultValue={JSON.stringify(product?.specifications ?? { Warranty: "12 months" }, null, 2)}
          name="specifications"
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block rounded-2xl border border-white/10 bg-black/25 p-4">
          <span className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-300">
            <UploadCloud className="h-4 w-4 text-[#c9a14a]" />
            Product images
          </span>
          <input className="block w-full text-sm text-slate-300 file:mr-4 file:rounded-full file:border-0 file:bg-[#c9a14a] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#07090f]" multiple name="images[]" type="file" />
        </label>
        <Field label="Image URLs" name="image_urls" placeholder="https://..., https://..." />
      </div>
      <div className="flex flex-wrap gap-4">
        <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
          <input name="featured" type="hidden" value="0" />
          <input className="accent-[#c9a14a]" defaultChecked={product?.featured} name="featured" type="checkbox" value="1" />
          Featured
        </label>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
          <input name="bestseller" type="hidden" value="0" />
          <input className="accent-[#c9a14a]" defaultChecked={product?.bestseller} name="bestseller" type="checkbox" value="1" />
          Best seller
        </label>
        <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
          <input className="accent-[#c9a14a]" name="replace_images" type="checkbox" value="1" />
          Replace existing images
        </label>
      </div>
      <div className="flex justify-end gap-3">
        <Button disabled={saving} onClick={onCancel} type="button" variant="secondary">
          Cancel
        </Button>
        <Button disabled={saving} type="submit">
          {saving ? "Saving..." : "Save product"}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  placeholder,
  defaultValue,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  placeholder: string;
  defaultValue?: string | number;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-slate-300">{label}</span>
      <input
        className="h-12 w-full rounded-2xl border border-white/10 bg-black/25 px-4 text-sm text-white outline-none"
        defaultValue={defaultValue}
        name={name}
        placeholder={placeholder}
        required={required}
        type={type}
      />
    </label>
  );
}
