import { siteConfig } from "@/constants/site";
import type { Product } from "@/types";

function normalizeWhatsAppNumber(number: string) {
  const digits = number.replace(/\D/g, "");

  if (digits.startsWith("060")) {
    return digits.slice(1);
  }

  if (digits.startsWith("0")) {
    return `60${digits.slice(1)}`;
  }

  return digits;
}

export function createWhatsAppUrl(message: string) {
  return `https://wa.me/${normalizeWhatsAppNumber(siteConfig.whatsappNumber)}?text=${encodeURIComponent(message)}`;
}

export function createProductWhatsAppUrl(product: Pick<Product, "name" | "sku">) {
  return createWhatsAppUrl(
    `Hello WA Spare Parts, I would like to order ${product.name} (SKU: ${product.sku}). Please confirm availability, fitment, price, and shipping options within Malaysia.`,
  );
}

export function createWholesaleWhatsAppUrl() {
  return createWhatsAppUrl(
    "Hello WA Spare Parts, I would like to request wholesale pricing. Please advise availability, MOQ, payment details, and shipping across Malaysia.",
  );
}
