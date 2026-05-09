"use client";

import { useEffect, useMemo, useState } from "react";
import { Filter, Search, SlidersHorizontal } from "lucide-react";
import type { Brand, Category, Product, StockStatus } from "@/types";
import { carModels } from "@/constants/site";
import { EmptyState, LoadingSkeleton } from "@/components/ui/state";
import { ProductCard } from "@/components/product/product-card";

type SortMode = "latest" | "price-low" | "price-high" | "featured";

export function ShopClient({
  products,
  categories,
  brands,
  initialQuery = "",
  initialCategory = "all",
  initialBrand = "all",
  initialModel = "all",
}: {
  products: Product[];
  categories: Category[];
  brands: Brand[];
  initialQuery?: string;
  initialCategory?: string;
  initialBrand?: string;
  initialModel?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [brand, setBrand] = useState(initialBrand);
  const [model, setModel] = useState(initialModel);
  const [stock, setStock] = useState<StockStatus | "all">("all");
  const [maxPrice, setMaxPrice] = useState("900");
  const [sort, setSort] = useState<SortMode>("latest");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const start = window.setTimeout(() => setLoading(true), 0);
    const timer = window.setTimeout(() => setLoading(false), 240);
    return () => {
      window.clearTimeout(start);
      window.clearTimeout(timer);
    };
  }, [query, category, brand, model, stock, maxPrice, sort]);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const max = Number(maxPrice);

    return products
      .filter((product) => {
        const matchesQuery =
          !normalizedQuery ||
          [product.name, product.sku, product.description, product.carModels.join(" ")]
            .join(" ")
            .toLowerCase()
            .includes(normalizedQuery);
        const matchesCategory = category === "all" || product.categoryId === category;
        const matchesBrand = brand === "all" || product.brandId === brand;
        const matchesModel = model === "all" || product.carModels.includes(model);
        const matchesStock = stock === "all" || product.stockStatus === stock;
        const matchesPrice = product.priceRM <= max;

        return matchesQuery && matchesCategory && matchesBrand && matchesModel && matchesStock && matchesPrice;
      })
      .sort((a, b) => {
        if (sort === "price-low") return a.priceRM - b.priceRM;
        if (sort === "price-high") return b.priceRM - a.priceRM;
        if (sort === "featured") return Number(b.featured) - Number(a.featured);
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [brand, category, maxPrice, model, products, query, sort, stock]);

  const categoryById = useMemo(() => Object.fromEntries(categories.map((item) => [item.id, item])), [categories]);
  const brandById = useMemo(() => Object.fromEntries(brands.map((item) => [item.id, item])), [brands]);

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      <aside className="h-max rounded-[28px] border border-white/10 bg-white/[0.045] p-5 lg:sticky lg:top-28">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#c9a14a]">Filters</p>
            <h2 className="mt-2 text-xl font-semibold text-white">Refine inventory</h2>
          </div>
          <Filter className="h-5 w-5 text-slate-400" />
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-medium text-slate-300">Search</span>
          <span className="relative block">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              className="h-12 w-full rounded-2xl border border-white/10 bg-black/25 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-[#c9a14a]/60"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Part name, SKU, car model"
              value={query}
            />
          </span>
        </label>

        <div className="mt-5 space-y-4">
          <FilterSelect label="Category" onChange={setCategory} value={category}>
            <option value="all">All categories</option>
            {categories.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </FilterSelect>
          <FilterSelect label="Brand" onChange={setBrand} value={brand}>
            <option value="all">All brands</option>
            {brands.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </FilterSelect>
          <FilterSelect label="Car model" onChange={setModel} value={model}>
            <option value="all">All models</option>
            {carModels.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </FilterSelect>
          <FilterSelect label="Stock status" onChange={(value) => setStock(value as StockStatus | "all")} value={stock}>
            <option value="all">Any stock</option>
            <option value="in-stock">In stock</option>
            <option value="low-stock">Low stock</option>
            <option value="preorder">Pre-order</option>
            <option value="out-of-stock">Out of stock</option>
          </FilterSelect>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-300">Max price: RM {maxPrice}</span>
            <input
              className="w-full accent-[#c9a14a]"
              max="1000"
              min="50"
              onChange={(event) => setMaxPrice(event.target.value)}
              step="25"
              type="range"
              value={maxPrice}
            />
          </label>
        </div>
      </aside>

      <section>
        <div className="mb-6 flex flex-col gap-4 rounded-[24px] border border-white/10 bg-white/[0.045] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#c9a14a]/12 text-[#f4d98b]">
              <SlidersHorizontal className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-white">{filteredProducts.length} products</p>
              <p className="text-xs text-slate-400">Retail and wholesale-ready inventory</p>
            </div>
          </div>
          <FilterSelect label="Sort" onChange={(value) => setSort(value as SortMode)} value={sort} compact>
            <option value="latest">Latest</option>
            <option value="featured">Featured</option>
            <option value="price-low">Price low to high</option>
            <option value="price-high">Price high to low</option>
          </FilterSelect>
        </div>

        {loading ? (
          <LoadingSkeleton cards={6} />
        ) : filteredProducts.length ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                brand={brandById[product.brandId]}
                category={categoryById[product.categoryId]}
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <EmptyState />
        )}
      </section>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  children,
  compact,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <label className={compact ? "min-w-48" : "block"}>
      <span className={compact ? "sr-only" : "mb-2 block text-sm font-medium text-slate-300"}>{label}</span>
      <select
        className="h-12 w-full rounded-2xl border border-white/10 bg-[#070b13] px-4 text-sm text-white outline-none transition focus:border-[#c9a14a]/60"
        onChange={(event) => onChange(event.target.value)}
        value={value}
      >
        {children}
      </select>
    </label>
  );
}
