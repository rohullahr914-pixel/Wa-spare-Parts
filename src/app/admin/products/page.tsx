import { ProductManagement } from "@/components/admin/product-management";
import { brands } from "@/data/brands";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

export default function AdminProductsPage() {
  return <ProductManagement brands={brands} categories={categories} products={products} />;
}
