import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import { brands as fallbackBrands } from "@/data/brands";
import { products as fallbackProducts } from "@/data/products";
import { fetchBrands, fetchProducts } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { PageTransition, Reveal } from "@/components/ui/reveal";
import { EmptyState, ErrorState } from "@/components/ui/state";

export const metadata: Metadata = {
  title: "Brands",
  description: "Browse trusted automotive brands available from WA Spare Parts in Kuala Lumpur.",
};

export default async function BrandsPage() {
  const [brandsResult, productsResult] = await Promise.allSettled([fetchBrands(), fetchProducts()]);
  const brands = brandsResult.status === "fulfilled" ? brandsResult.value : fallbackBrands;
  const products = productsResult.status === "fulfilled" ? productsResult.value : fallbackProducts;
  const hasApiError = brandsResult.status === "rejected" || productsResult.status === "rejected";

  return (
    <PageTransition>
      <section className="relative overflow-hidden pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(201,161,74,0.18),transparent_34%),linear-gradient(180deg,#070b13_0%,#05070c_75%)]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-4xl">
            <Badge tone="gold">Trusted brands</Badge>
            <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl">
              Premium OEM and aftermarket brands for serious buyers.
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Browse brands and supplier lines available through WA Spare Parts, then confirm exact
              stock, fitment, and shipping details before ordering.
            </p>
          </div>

          {hasApiError ? (
            <div className="mb-6">
              <ErrorState message="Laravel API is not reachable, so brands are showing sample data." />
            </div>
          ) : null}

          {brands.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {brands.map((brand, index) => {
              const count = brand.productCount ?? products.filter((product) => product.brandId === brand.id).length;
              return (
                <Reveal delay={index * 0.04} key={brand.id}>
                  <Link
                    className="group block rounded-[28px] border border-white/10 bg-white/[0.045] p-6 transition hover:border-[#c9a14a]/45 hover:bg-white/[0.07]"
                    href={`/shop?brand=${brand.slug}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c9a14a]/12 text-[#f4d98b]">
                        <BadgeCheck className="h-6 w-6" />
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-slate-500 transition group-hover:text-[#c9a14a]" />
                    </div>
                    <div className="mt-10 flex h-28 items-center justify-center rounded-2xl border border-white/10 bg-black/25">
                      <span className="text-xl font-black tracking-[0.22em] text-white">{brand.logo}</span>
                    </div>
                    <h2 className="mt-5 text-xl font-semibold text-white">{brand.name}</h2>
                    <p className="mt-2 text-sm text-slate-400">{count} catalog products</p>
                  </Link>
                </Reveal>
              );
            })}
          </div> : <EmptyState title="No brands yet" description="Add brands from the admin dashboard to populate this page." />}
        </div>
      </section>
    </PageTransition>
  );
}
