"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import type { Product } from "@/types";
import { cn } from "@/lib/utils";

export function ProductGallery({ product }: { product: Product }) {
  const [activeImage, setActiveImage] = useState(product.images[0]);

  return (
    <div className="space-y-4">
      <motion.div
        className="group relative aspect-[4/3] overflow-hidden rounded-[32px] border border-white/10 bg-black shadow-[0_28px_90px_rgba(0,0,0,0.34)]"
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
      >
        <Image
          alt={product.name}
          className="object-cover transition duration-700 group-hover:scale-110"
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          src={activeImage}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05070c]/45 to-transparent" />
      </motion.div>
      <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-thin">
        {product.images.map((image) => (
          <button
            aria-label={`Show ${product.name} image`}
            className={cn(
              "relative h-20 w-24 shrink-0 overflow-hidden rounded-2xl border bg-black",
              activeImage === image ? "border-[#c9a14a]" : "border-white/10",
            )}
            key={image}
            onClick={() => setActiveImage(image)}
            type="button"
          >
            <Image alt={product.name} className="object-cover" fill sizes="96px" src={image} />
          </button>
        ))}
      </div>
    </div>
  );
}
