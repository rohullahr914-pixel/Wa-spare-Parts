import { createPageMetadata } from "@/lib/seo";
import { HomePage } from "@/components/home/home-page";
import { PageTransition } from "@/components/ui/reveal";
import { brands as fallbackBrands } from "@/data/brands";
import { categories as fallbackCategories } from "@/data/categories";
import { products as fallbackProducts } from "@/data/products";
import { fetchBrands, fetchCategories, fetchProducts } from "@/lib/api";

export const metadata = createPageMetadata({
  title: "Car Spare Parts Malaysia",
  description:
    "WA Spare Parts is a Kuala Lumpur auto parts supplier for retail orders, wholesale car parts, fitment support, and Malaysia-wide shipping.",
  path: "/",
  keywords: ["auto parts Kuala Lumpur", "car spare parts Malaysia", "wholesale car parts Malaysia"],
});

export default async function Home() {
  const [products, categories, brands] = await Promise.all([
    fetchProducts().catch(() => fallbackProducts),
    fetchCategories().catch(() => fallbackCategories),
    fetchBrands().catch(() => fallbackBrands),
  ]);

  return (
    <PageTransition>
      <HomePage brands={brands} categories={categories} products={products} />
    </PageTransition>
  );
}
