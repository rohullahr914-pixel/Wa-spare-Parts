import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, Car, MessageCircle, PackageCheck, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { brands as fallbackBrands } from "@/data/brands";
import { categories as fallbackCategories } from "@/data/categories";
import { products as fallbackProducts } from "@/data/products";
import { fetchBrands, fetchCategories, fetchProduct, fetchProducts } from "@/lib/api";
import { createPageMetadata } from "@/lib/seo";
import { createProductWhatsAppUrl } from "@/lib/whatsapp";
import { formatRM, formatUSD, stockLabel } from "@/lib/utils";
import { ProductCard } from "@/components/product/product-card";
import { ProductGallery } from "@/components/product/product-gallery";
import { TrustBadges } from "@/components/product/trust-badges";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { PageTransition, Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProduct(slug).catch(() => fallbackProducts.find((item) => item.slug === slug));

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return createPageMetadata({
    title: product.name,
    description: `${product.name} (${product.sku}) from WA Spare Parts. View pricing, stock status, fitment, specifications, and WhatsApp ordering with shipping across Malaysia.`,
    path: `/product/${product.slug}`,
    image: product.images[0],
    keywords: [product.name, product.sku, "car spare parts Malaysia", "auto parts Kuala Lumpur"],
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await fetchProduct(slug).catch(() => fallbackProducts.find((item) => item.slug === slug));

  if (!product) notFound();

  const [products, categories, brands] = await Promise.all([
    fetchProducts().catch(() => fallbackProducts),
    fetchCategories().catch(() => fallbackCategories),
    fetchBrands().catch(() => fallbackBrands),
  ]);

  const category = categories.find((item) => item.id === product.categoryId);
  const brand = brands.find((item) => item.id === product.brandId);
  const relatedProducts = products
    .filter((item) => item.id !== product.id && item.categoryId === product.categoryId)
    .slice(0, 4);
  const stockTone =
    product.stockStatus === "in-stock" ? "green" : product.stockStatus === "low-stock" ? "gold" : "red";

  return (
    <PageTransition>
      <section className="relative overflow-hidden pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_10%,rgba(201,161,74,0.18),transparent_34%),linear-gradient(180deg,#070b13_0%,#05070c_75%)]" />
        <div className="relative mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
          <Link className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white" href="/shop">
            <ArrowLeft className="h-4 w-4" />
            Back to shop
          </Link>

          <div className="grid gap-10 lg:grid-cols-[1fr_0.92fr] lg:items-start">
            <ProductGallery product={product} />

            <Reveal>
              <div className="rounded-[32px] border border-white/10 bg-white/[0.045] p-6 md:p-8">
                <div className="mb-5 flex flex-wrap gap-2">
                  {brand ? <Badge tone="gold">{brand.name}</Badge> : null}
                  {category ? <Badge>{category.name}</Badge> : null}
                  <Badge tone={stockTone}>{stockLabel(product.stockStatus)}</Badge>
                </div>

                <h1 className="text-balance text-4xl font-semibold tracking-tight text-white md:text-5xl">
                  {product.name}
                </h1>
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">
                  SKU: {product.sku}
                </p>
                <p className="mt-6 text-base leading-8 text-slate-300">{product.description}</p>

                <div className="mt-7 grid gap-4 rounded-[24px] border border-white/10 bg-black/20 p-5 sm:grid-cols-2">
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Price RM</p>
                    <p className="mt-2 text-3xl font-semibold text-white">{formatRM(product.priceRM)}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Price USD</p>
                    <p className="mt-2 text-3xl font-semibold text-white">{formatUSD(product.priceUSD)}</p>
                  </div>
                </div>

                <div className="mt-7">
                  <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.24em] text-white">
                    <Car className="h-4 w-4 text-[#c9a14a]" />
                    Car compatibility
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {product.carModels.map((model) => (
                      <Badge key={model}>{model}</Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink className="sm:flex-1" external href={createProductWhatsAppUrl(product)}>
                    <MessageCircle className="h-4 w-4" />
                    Order on WhatsApp
                  </ButtonLink>
                  <ButtonLink className="sm:flex-1" href="/contact" variant="secondary">
                    Ask a question
                  </ButtonLink>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <div className="rounded-[28px] border border-white/10 bg-white/[0.045] p-6">
                <h2 className="flex items-center gap-2 text-xl font-semibold text-white">
                  <PackageCheck className="h-5 w-5 text-[#c9a14a]" />
                  Specifications
                </h2>
                <dl className="mt-6 divide-y divide-white/10">
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <div className="grid grid-cols-[0.9fr_1.1fr] gap-4 py-4 text-sm" key={key}>
                      <dt className="text-slate-500">{key}</dt>
                      <dd className="font-medium text-slate-100">{value}</dd>
                    </div>
                  ))}
                  <div className="grid grid-cols-[0.9fr_1.1fr] gap-4 py-4 text-sm">
                    <dt className="text-slate-500">Quantity</dt>
                    <dd className="font-medium text-slate-100">{product.quantity}</dd>
                  </div>
                </dl>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-[28px] border border-white/10 bg-white/[0.045] p-6">
                <h2 className="flex items-center gap-2 text-xl font-semibold text-white">
                  <ShieldCheck className="h-5 w-5 text-[#c9a14a]" />
                  Trust badges
                </h2>
                <div className="mt-6">
                  <TrustBadges />
                </div>
              </div>
            </Reveal>
          </div>

          <section className="mt-20">
            <SectionHeader
              description="Parts in the same category that may fit adjacent service needs."
              eyebrow="Related products"
              title="Complete the service with compatible parts."
            />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {(relatedProducts.length ? relatedProducts : products.filter((item) => item.id !== product.id).slice(0, 4)).map((item) => (
                <ProductCard
                  brand={brands.find((brandItem) => brandItem.id === item.brandId)}
                  category={categories.find((categoryItem) => categoryItem.id === item.categoryId)}
                  compact
                  key={item.id}
                  product={item}
                />
              ))}
            </div>
          </section>
        </div>
      </section>
    </PageTransition>
  );
}
