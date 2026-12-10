import rawProducts from "@/data/products.json";
import { CATEGORIES, type CategorySlug } from "@/lib/brand";

export type ScentFamily = "floral" | "woody" | "musky" | "oud" | "sweet" | "";

export interface ProductSizeOption {
  label: string;
  price: number;
  oldPrice?: number | null;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  urduName: string;
  category: CategorySlug;
  price: number | null;
  oldPrice: number | null;
  images: string[];
  sizes: ProductSizeOption[];
  scentFamily: ScentFamily;
  description: string;
  featured: boolean;
  inStock: boolean;
}

export const products: Product[] = rawProducts as Product[];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return products.filter((p) => p.category === category);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getCategoryInfo(slug: string) {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function hasScentQuizProducts(): boolean {
  return products.some((p) => Boolean(p.scentFamily && p.scentFamily.trim().length > 0));
}

export function formatPKR(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return "Price on request";
  }
  return `PKR ${amount.toLocaleString("en-PK")}`;
}

export function getDiscountPercent(price: number | null, oldPrice: number | null): number | null {
  if (price === null || oldPrice === null || oldPrice <= price || oldPrice <= 0) {
    return null;
  }
  return Math.round(((oldPrice - price) / oldPrice) * 100);
}

/**
 * Tiered advance payment for parcel orders:
 * - Under PKR 3,000: PKR 0 advance (Full COD)
 * - PKR 3,000 – 4,999: PKR 500 advance
 * - PKR 5,000+: PKR 1,000 advance
 */
export function getAdvanceAmount(subtotal: number): number {
  if (subtotal >= 5000) return 1000;
  if (subtotal >= 3000) return 500;
  return 0;
}
