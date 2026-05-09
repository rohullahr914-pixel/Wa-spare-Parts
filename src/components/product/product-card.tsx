"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { Brand, Category, Product } from "@/types";
import { createProductWhatsAppUrl } from "@/lib/whatsapp";
import { cn, formatRM, formatUSD, stockLabel } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function ProductCard({
  product,
  category,
  brand,
  compact = false,
}: {
  product: Product;
  category?: Category;
  brand?: Brand;
  compact?: boolean;
}) {
  const stockTone =
    product.stockStatus === "in-stock" ? "green" : product.stockStatus === "low-stock" ? "gold" : "red";

  return (
    <motion.article
      className="group overflow-hidden rounded-[26px] border border-white/10 bg-[#0b111d]/90 shadow-[0_24px_70px_rgba(0,0,0,0.25)]"
      transition={{ duration: 0.25 }}
      whileHover={{ y: -8 }}
    >
      <Link className="block" href={`/product/${product.slug}`}>
        <div className={cn("relative overflow-hidden bg-black", compact ? "h-44" : "h-56")}>
          <Image
            alt={product.name}
            className="object-cover transition duration-700 group-hover:scale-110"
            fill
            sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
            src={product.images[0]}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070c] via-transparent to-transparent" />
          <div className="absolute left-4 top-4 flex gap-2">
            {product.featured ? <Badge tone="gold">Featured</Badge> : null}
            {product.bestseller ? <Badge tone="red">Best seller</Badge> : null}
          </div>
        </div>
      </Link>

      <div className="p-5">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c9a14a]">
              {brand?.name ?? "Premium"}
            </p>
            <Link href={`/product/${product.slug}`}>
              <h3 className="mt-2 line-clamp-2 text-lg font-semibold leading-snug text-white transition group-hover:text-[#f3d27a]">
                {product.name}
              </h3>
            </Link>
          </div>
          <Link
            aria-label={`View ${product.name}`}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/6 text-white transition hover:border-[#c9a14a]/60"
            href={`/product/${product.slug}`}
          >
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <p className="line-clamp-2 min-h-11 text-sm leading-6 text-slate-400">{product.description}</p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <Badge tone={stockTone}>{stockLabel(product.stockStatus)}</Badge>
          {category ? <Badge>{category.name}</Badge> : null}
        </div>

        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-2xl font-semibold tracking-tight text-white">{formatRM(product.priceRM)}</p>
            <p className="text-sm text-slate-500">{formatUSD(product.priceUSD)}</p>
          </div>
          <a
            aria-label={`Order ${product.name} on WhatsApp`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#25d366] text-[#052b13] shadow-[0_14px_30px_rgba(37,211,102,0.22)] transition hover:bg-[#32e175]"
            href={createProductWhatsAppUrl(product)}
            rel="noopener noreferrer"
            target="_blank"
          >
            <MessageCircle className="h-5 w-5" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
