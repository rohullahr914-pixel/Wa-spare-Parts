import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, PackageCheck } from "lucide-react";
import { categories as fallbackCategories } from "@/data/categories";
import { products as fallbackProducts } from "@/data/products";
import { fetchCategories, fetchProducts } from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { PageTransition, Reveal } from "@/components/ui/reveal";
import { EmptyState, ErrorState } from "@/components/ui/state";

export const metadata: Metadata = {
  title: "Categories",
  description: "Explore WA Spare Parts product categories for engine, braking, suspension, filters, electrical, body, and lighting parts.",
};

const fallbackImage = "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1200&q=80";

export default async function CategoriesPage() {
  const [categoriesResult, productsResult] = await Promise.allSettled([fetchCategories(), fetchProducts()]);
  const categories = categoriesResult.status === "fulfilled" ? categoriesResult.value : fallbackCategories;
  const products = productsResult.status === "fulfilled" ? productsResult.value : fallbackProducts;
  const hasApiError = categoriesResult.status === "rejected" || productsResult.status === "rejected";

  return (
    <PageTransition>
      <section className="relative overflow-hidden pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(201,161,74,0.18),transparent_34%),linear-gradient(180deg,#070b13_0%,#05070c_75%)]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <div className="mb-12 max-w-4xl">
            <Badge tone="gold">Category taxonomy</Badge>
            <h1 className="mt-5 text-balance text-4xl font-semibold tracking-tight text-white md:text-6xl">
              Browse spare parts by service category.
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Each category is database-ready with slug, image, description, and product relationships.
            </p>
          </div>

          {hasApiError ? (
            <div className="mb-6">
              <ErrorState message="Laravel API is not reachable, so categories are showing sample data." />
            </div>
          ) : null}

          {categories.length ? <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {categories.map((category, index) => {
              const count = category.productCount ?? products.filter((product) => product.categoryId === category.id).length;
              return (
                <Reveal delay={index * 0.05} key={category.id}>
                  <Link
                    className="group relative block min-h-[360px] overflow-hidden rounded-[30px] border border-white/10 bg-black"
                    href={`/shop?category=${category.slug}`}
                  >
                    <Image
                      alt={category.name}
                      className="object-cover opacity-70 transition duration-700 group-hover:scale-110"
                      fill
                      sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                      src={category.image || fallbackImage}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05070c] via-[#05070c]/35 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <div className="mb-5 flex items-center justify-between">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#c9a14a]/35 bg-[#c9a14a]/12 text-[#f4d98b]">
                          <PackageCheck className="h-6 w-6" />
                        </span>
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/8 text-white">
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </div>
                      <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#c9a14a]">
                        {count} products
                      </p>
                      <h2 className="mt-2 text-2xl font-semibold text-white">{category.name}</h2>
                      <p className="mt-3 text-sm leading-7 text-slate-300">{category.description}</p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div> : <EmptyState title="No categories yet" description="Add categories from the admin dashboard to populate this page." />}
        </div>
      </section>
    </PageTransition>
  );
}
