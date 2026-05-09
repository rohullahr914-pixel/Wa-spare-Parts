import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Car,
  CheckCircle2,
  MessageCircle,
  PackageCheck,
  Search,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import { brands as fallbackBrands } from "@/data/brands";
import { categories as fallbackCategories } from "@/data/categories";
import { products as fallbackProducts } from "@/data/products";
import type { Brand, Category, Product } from "@/types";
import { carModels, siteConfig } from "@/constants/site";
import { createWhatsAppUrl, createWholesaleWhatsAppUrl } from "@/lib/whatsapp";
import { ProductCard } from "@/components/product/product-card";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeader } from "@/components/ui/section-header";

type HomePageProps = {
  products?: Product[];
  categories?: Category[];
  brands?: Brand[];
};

export function HomePage({
  products = fallbackProducts,
  categories = fallbackCategories,
  brands = fallbackBrands,
}: HomePageProps) {
  const brandById = Object.fromEntries(brands.map((brand) => [brand.id, brand]));
  const categoryById = Object.fromEntries(categories.map((category) => [category.id, category]));
  const featuredProducts = products.filter((product) => product.featured).slice(0, 4);
  const bestSellers = products.filter((product) => product.bestseller).slice(0, 4);
  const newArrivals = [...products]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 4);

  return (
    <main className="overflow-hidden bg-[#05070c]">
      <HeroSection />
      <FeaturedCategories categories={categories} />
      <ProductSection
        brandById={brandById}
        categoryById={categoryById}
        description="A focused selection of spare parts with SKU-ready data, stock status, fitment details, and a direct WhatsApp order flow."
        eyebrow="Featured parts"
        products={featuredProducts}
        title="High-confidence inventory for serious drivers and workshops."
      />
      <WhyChooseUs />
      <WholesaleBanner />
      <TrustedBrands brands={brands} />
      <CompatibilitySection />
      <ProductSection
        brandById={brandById}
        categoryById={categoryById}
        description="Recently added items prepared for immediate retail inquiry or wholesale pricing discussion."
        eyebrow="New arrivals"
        products={newArrivals}
        title="Fresh stock from trusted automotive suppliers."
      />
      <ProductSection
        brandById={brandById}
        categoryById={categoryById}
        description="Fast-moving products selected for service centers, fleet teams, and high-demand replacement cycles."
        eyebrow="Best sellers"
        products={bestSellers}
        title="Popular parts buyers ask for again and again."
      />
      <Testimonials />
      <FAQPreview />
      <ContactCTA />
    </main>
  );
}

function HeroSection() {
  return (
    <section className="relative min-h-[92vh] overflow-hidden pt-28">
      <div className="absolute inset-0">
        <Image
          alt="Professional automotive workshop with engine parts and tools"
          className="object-cover opacity-45"
          fill
          priority
          sizes="100vw"
          src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=2200&q=85"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(201,161,74,0.28),transparent_32%),linear-gradient(90deg,#05070c_0%,rgba(5,7,12,0.82)_44%,rgba(5,7,12,0.28)_100%)]" />
        <div className="absolute inset-0 premium-grid opacity-55" />
      </div>

      <div className="relative mx-auto grid min-h-[calc(92vh-7rem)] max-w-7xl items-center gap-12 px-4 pb-16 sm:px-6 lg:grid-cols-[1.04fr_0.96fr] lg:px-8">
        <Reveal>
          <div>
            <Badge tone="gold">Auto parts supplier in Kuala Lumpur</Badge>
            <h1 className="mt-7 max-w-4xl text-balance text-5xl font-semibold leading-[0.98] tracking-tight text-white md:text-7xl">
              WA Spare Parts
            </h1>
            <p className="mt-5 max-w-2xl text-xl font-medium text-[#f4d98b] md:text-2xl">
              {siteConfig.slogan}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              Retail and wholesale spare parts support for customers who need fitment guidance,
              clear stock visibility, direct WhatsApp ordering, and shipping across Malaysia.
            </p>

            <form action="/shop" className="mt-8 flex max-w-2xl flex-col gap-3 rounded-[24px] border border-white/10 bg-black/35 p-3 backdrop-blur-xl sm:flex-row">
              <label className="relative flex-1">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
                <input
                  className="h-[52px] w-full rounded-2xl border border-white/10 bg-white/8 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-[#c9a14a]/70"
                  name="q"
                  placeholder="Search by product, SKU, or car model"
                />
              </label>
              <Button className="h-[52px] sm:w-40" type="submit">
                Shop now
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink external href={createWhatsAppUrl("Hello WA Spare Parts, I want to order car spare parts. Please confirm availability, fitment, price, and shipping within Malaysia.")}>
                <MessageCircle className="h-4 w-4" />
                WhatsApp order
              </ButtonLink>
              <ButtonLink href="/wholesale" variant="secondary">
                Wholesale supply
              </ButtonLink>
            </div>

            <div className="mt-9 grid max-w-2xl gap-3 sm:grid-cols-3">
              {[
                ["Retail", "Direct WhatsApp inquiry"],
                ["Wholesale", "Bulk pricing workflow"],
                ["Shipping", siteConfig.shippingCoverage],
              ].map(([label, value]) => (
                <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4 backdrop-blur" key={label}>
                  <p className="text-xs uppercase tracking-[0.22em] text-slate-500">{label}</p>
                  <p className="mt-2 text-sm font-semibold text-white">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.18}>
          <div className="relative mx-auto w-full max-w-lg lg:mr-0">
            <div className="absolute -inset-6 rounded-[42px] bg-[#c9a14a]/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-[#080d16]/80 p-4 shadow-[0_30px_120px_rgba(0,0,0,0.48)] backdrop-blur-xl">
              <div className="relative aspect-square overflow-hidden rounded-[28px] bg-black">
                <Image
                  alt="WA Spare Parts logo"
                  className="object-cover"
                  fill
                  priority
                  sizes="(min-width: 1024px) 520px, 90vw"
                  src="/images/wa-spare-parts-logo.jpeg"
                />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {[
                  ["8+", "Brands"],
                  ["150+", "SKUs ready"],
                  ["B2B", "Wholesale"],
                ].map(([value, label]) => (
                  <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-4 text-center" key={label}>
                    <p className="text-xl font-semibold text-white">{value}</p>
                    <p className="mt-1 text-xs text-slate-400">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FeaturedCategories({ categories }: { categories: Category[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        description="Structured categories help customers and workshops move quickly from part need to fitment confirmation."
        eyebrow="Featured categories"
        title="Premium parts organized for fast fitment decisions."
        action={
          <ButtonLink href="/categories" variant="secondary">
            View all categories
          </ButtonLink>
        }
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((category, index) => (
          <Reveal delay={index * 0.05} key={category.id}>
            <Link
              className="group relative block min-h-72 overflow-hidden rounded-[28px] border border-white/10 bg-black"
              href={`/shop?category=${category.slug}`}
            >
              <Image
                alt={category.name}
                className="object-cover opacity-72 transition duration-700 group-hover:scale-110 group-hover:opacity-90"
                fill
                sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                src={category.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05070c] via-[#05070c]/30 to-transparent" />
              <div className="absolute bottom-0 p-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#c9a14a]/35 bg-[#c9a14a]/12 text-[#f4d98b]">
                  <PackageCheck className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-semibold text-white">{category.name}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{category.description}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ProductSection({
  eyebrow,
  title,
  description,
  products: sectionProducts,
  brandById,
  categoryById,
}: {
  eyebrow: string;
  title: string;
  description: string;
  products: Product[];
  brandById: Record<string, Brand>;
  categoryById: Record<string, Category>;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        action={
          <ButtonLink href="/shop" variant="secondary">
            Open shop
          </ButtonLink>
        }
        description={description}
        eyebrow={eyebrow}
        title={title}
      />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {sectionProducts.map((product) => (
          <ProductCard
            brand={brandById[product.brandId]}
            category={categoryById[product.categoryId]}
            compact
            key={product.id}
            product={product}
          />
        ))}
      </div>
    </section>
  );
}

function WhyChooseUs() {
  const items = [
    {
      icon: ShieldCheck,
      title: "Fitment-first buying",
      text: "SKU, brand, category, and model compatibility are structured for accurate recommendations.",
    },
    {
      icon: Sparkles,
      title: "Premium presentation",
      text: "Every product page is designed to support customer trust before the WhatsApp order.",
    },
    {
      icon: Truck,
      title: "Malaysia-wide shipping",
      text: "Based in Kuala Lumpur with shipping available across Malaysia for retail and wholesale orders.",
    },
    {
      icon: Building2,
      title: "Wholesale-ready",
      text: "Bulk inquiry flows are separated from retail orders for cleaner B2B handling.",
    },
  ];

  return (
    <section className="border-y border-white/10 bg-[#080d16] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          description="Built around clear product data, responsive customer support, and practical fulfillment across Malaysia."
          eyebrow="Why choose us"
          title="A high-trust buying experience for retail and trade customers."
        />
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal delay={index * 0.05} key={item.title}>
                <div className="h-full rounded-[26px] border border-white/10 bg-white/[0.045] p-6">
                  <div className="mb-6 inline-flex h-[52px] w-[52px] items-center justify-center rounded-2xl bg-[#c9a14a]/12 text-[#f4d98b]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function WholesaleBanner() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <Reveal>
        <div className="relative overflow-hidden rounded-[34px] border border-[#c9a14a]/20 bg-[#0b111d] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.34)] md:p-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(201,161,74,0.2),transparent_32%),radial-gradient(circle_at_20%_85%,rgba(212,33,45,0.16),transparent_28%)]" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_0.82fr] lg:items-center">
            <div>
              <Badge tone="gold">B2B wholesale program</Badge>
              <h2 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight text-white md:text-5xl">
                Bulk supply for workshops, fleet operators, and spare parts resellers.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
                Request pricing for recurring parts demand, multi-brand service kits, or export
                inquiries with a dedicated wholesale workflow and shipping support across Malaysia.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href="/wholesale">
                  Request wholesale
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink external href={createWholesaleWhatsAppUrl()} variant="secondary">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp wholesale
                </ButtonLink>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {["Bulk order quotes", "Workshop supply", "Fleet maintenance", "Export-ready catalog"].map((item) => (
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] p-4" key={item}>
                  <CheckCircle2 className="h-5 w-5 text-[#c9a14a]" />
                  <span className="text-sm font-semibold text-slate-100">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function TrustedBrands({ brands }: { brands: Brand[] }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        description="Brand-led inventory helps buyers compare OEM-style, aftermarket, and service replacement options with confidence."
        eyebrow="Trusted brands"
        title="Recognized names, premium fitment, and OEM-grade options."
        action={
          <ButtonLink href="/brands" variant="secondary">
            Browse brands
          </ButtonLink>
        }
      />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {brands.map((brand) => (
          <Reveal key={brand.id}>
            <Link
              className="flex h-32 items-center justify-center rounded-[24px] border border-white/10 bg-white/[0.045] text-center transition hover:border-[#c9a14a]/45 hover:bg-white/[0.075]"
              href={`/shop?brand=${brand.slug}`}
            >
              <span className="text-lg font-black tracking-[0.18em] text-slate-100">{brand.logo}</span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function CompatibilitySection() {
  return (
    <section className="border-y border-white/10 bg-[#080d16] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <Reveal>
            <div>
              <Badge tone="gold">Car model compatibility</Badge>
              <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-white md:text-5xl">
                Help buyers match the right part before they place an order.
              </h2>
              <p className="mt-5 text-base leading-8 text-slate-300">
                Product records include model compatibility data so customers can share their
                vehicle details before confirming price, stock, and shipping.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="grid gap-3 sm:grid-cols-2">
              {carModels.map((model) => (
                <Link
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.045] p-4 text-sm font-semibold text-slate-100 transition hover:border-[#c9a14a]/45"
                  href={`/shop?model=${encodeURIComponent(model)}`}
                  key={model}
                >
                  <Car className="h-5 w-5 text-[#c9a14a]" />
                  {model}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    {
      quote: "Clear fitment advice and fast WhatsApp response for workshop replenishment.",
      name: "Workshop buyer",
      role: "Kuala Lumpur",
    },
    {
      quote: "The stock layout makes it easy to request the exact SKU and confirm pricing.",
      name: "Retail customer",
      role: "Selangor",
    },
    {
      quote: "Wholesale request flow is simple and professional for monthly supply planning.",
      name: "Fleet operator",
      role: "Malaysia",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeader
        description="The storefront is shaped around the needs of workshops, retail drivers, and fleet operators."
        eyebrow="Customer priorities"
        title="Clear answers before customers commit to an order."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <Reveal delay={index * 0.05} key={testimonial.name}>
            <div className="h-full rounded-[26px] border border-white/10 bg-white/[0.045] p-6">
              <BadgeCheck className="h-7 w-7 text-[#c9a14a]" />
              <p className="mt-5 text-lg leading-8 text-white">"{testimonial.quote}"</p>
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="text-sm text-slate-400">{testimonial.role}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FAQPreview() {
  const faqs = [
    ["How do I order?", "Open any product and tap the WhatsApp order button with the product SKU prefilled."],
    ["Do you support wholesale?", "Yes. The wholesale page includes a bulk request form and direct WhatsApp CTA."],
    ["Do you ship outside Kuala Lumpur?", "Yes. Shipping is available across Malaysia."],
  ];

  return (
    <section className="border-y border-white/10 bg-[#080d16] py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          action={
            <ButtonLink href="/faq" variant="secondary">
              View FAQ
            </ButtonLink>
          }
          description="Short answers for high-intent buyers before they contact the store."
          eyebrow="FAQ preview"
          title="Fast answers for product and wholesale inquiries."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {faqs.map(([question, answer]) => (
            <div className="rounded-[24px] border border-white/10 bg-white/[0.045] p-6" key={question}>
              <h3 className="text-lg font-semibold text-white">{question}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-400">{answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactCTA() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <Reveal>
        <div className="rounded-[34px] border border-white/10 bg-white/[0.045] p-8 text-center md:p-12">
          <Badge tone="gold">Ready to order</Badge>
          <h2 className="mx-auto mt-5 max-w-3xl text-balance text-3xl font-semibold tracking-tight text-white md:text-5xl">
            Send us your car model, product need, or SKU and our team will assist.
          </h2>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <ButtonLink external href={createWhatsAppUrl("Hello WA Spare Parts, I need help with a spare parts order. Please confirm the correct part, current price, and shipping within Malaysia.")}>
              <MessageCircle className="h-4 w-4" />
              WhatsApp now
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Contact page
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
