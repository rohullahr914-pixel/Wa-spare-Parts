import { brands as fallbackBrands } from "@/data/brands";
import { categories as fallbackCategories } from "@/data/categories";
import { products as fallbackProducts } from "@/data/products";
import { fetchBrands, fetchCategories, fetchProducts } from "@/lib/api";
import { createPageMetadata } from "@/lib/seo";
import { ShopClient } from "@/components/product/shop-client";
import { Badge } from "@/components/ui/badge";
import { ErrorState } from "@/components/ui/state";
import { PageTransition } from "@/components/ui/reveal";

export const metadata = createPageMetadata({
  title: "Shop Car Spare Parts",
  description:
    "Browse WA Spare Parts inventory with filters for category, brand, car model, price, stock status, and direct WhatsApp ordering across Malaysia.",
  path: "/shop",
  keywords: ["shop auto parts Malaysia", "Kuala Lumpur car parts", "car spare parts Malaysia"],
});

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const getParam = (key: string) => {
    const value = params[key];
    return Array.isArray(value) ? value[0] : value;
  };

  const categorySlug = getParam("category");
  const brandSlug = getParam("brand");
  const model = getParam("model");
  const [productsResult, categoriesResult, brandsResult] = await Promise.allSettled([
    fetchProducts(),
    fetchCategories(),
    fetchBrands(),
  ]);

  const products = productsResult.status === "fulfilled" ? productsResult.value : fallbackProducts;
  const categories = categoriesResult.status === "fulfilled" ? categoriesResult.value : fallbackCategories;
  const brands = brandsResult.status === "fulfilled" ? brandsResult.value : fallbackBrands;
  const hasApiError = [productsResult, categoriesResult, brandsResult].some((result) => result.status === "rejected");

  const initialCategory = categories.find((item) => item.slug === categorySlug)?.id ?? "all";
  const initialBrand = brands.find((item) => item.slug === brandSlug)?.id ?? "all";

  return (
    <PageTransition>
      <section className="relative overflow-hidden pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(201,161,74,0.2),transparent_34%),linear-gradient(180deg,#070b13_0%,#05070c_76%)]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-4xl">
            <Badge tone="gold">Premium inventory</Badge>
            <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl">
              Shop car spare parts with precise filters and WhatsApp ordering.
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
              Search by part name, SKU, brand, category, car model, price range, and stock status.
            </p>
          </div>

          {hasApiError ? (
            <div className="mb-6">
              <ErrorState message="Laravel API is not reachable, so the shop is showing sample catalog data." />
            </div>
          ) : null}

          <ShopClient
            brands={brands}
            categories={categories}
            initialBrand={initialBrand}
            initialCategory={initialCategory}
            initialModel={model ?? "all"}
            initialQuery={getParam("q") ?? ""}
            products={products}
          />
        </div>
      </section>
    </PageTransition>
  );
}
