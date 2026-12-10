import rawProducts from "@/data/products.json";
import { CATEGORIES, type CategorySlug } from "@/lib/brand";

export type ScentFamily = "floral" | "woody" | "musky" | "oud" | "sweet" | "";
export type Audience = "men" | "women" | "unisex" | "";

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
  audience?: Audience;
  size?: string;
  longevity?: string;
  bestSeller?: boolean;
  newArrival?: boolean;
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
  if (category === "men" || category === "mens-perfumes") {
    return products.filter((p) => p.audience === "men");
  }
  if (category === "women" || category === "womens-perfumes") {
    return products.filter((p) => p.audience === "women");
  }
  if (category === "unisex" || category === "unisex-perfumes") {
    return products.filter((p) => p.audience === "unisex");
  }
  if (category === "everyday-oud" || category === "traditional-oud" || category === "premium-oud-oil") {
    return products.filter(
      (p) => p.category === category || (category === "traditional-oud" && p.category === "oud")
    );
  }
  return products.filter((p) => p.category === category);
}

export function getBestSellers(): Product[] {
  return products.filter((p) => Boolean(p.bestSeller));
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => Boolean(p.newArrival));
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
