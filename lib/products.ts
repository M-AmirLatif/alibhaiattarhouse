import { cache } from "react";
import rawProducts from "@/data/products.json";
import { CATEGORIES, type CategorySlug } from "@/lib/brand";
import { getSupabasePublic, isSupabaseConfigured } from "@/lib/supabase";

export const SCENT_FAMILY_OPTIONS = [
  { value: "floral", label: "Floral" },
  { value: "woody", label: "Woody" },
  { value: "musky", label: "Musky" },
  { value: "oud", label: "Oud" },
  { value: "sweet", label: "Sweet" },
  { value: "fresh", label: "Fresh / Aquatic" },
  { value: "citrus", label: "Citrus" },
  { value: "spicy", label: "Spicy" },
  { value: "oriental", label: "Oriental" },
  { value: "green", label: "Green" },
  { value: "fruity", label: "Fruity" },
  { value: "aromatic", label: "Aromatic / Fougere" },
  { value: "powdery", label: "Powdery" },
  { value: "earthy", label: "Earthy" },
  { value: "sandalwood", label: "Sandalwood / Resins" },
] as const;

export type ScentFamily = string;
export type Audience = "men" | "women" | "unisex" | "";

export function parseScentFamilies(raw?: string): string[] {
  if (!raw) return [];
  return raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

export function formatScentFamilyLabels(raw?: string): string[] {
  const list = parseScentFamilies(raw);
  return list.map(
    (val) => SCENT_FAMILY_OPTIONS.find((opt) => opt.value === val)?.label || val
  );
}

export interface FragranceNotesParsed {
  story: string;
  topNotes: string;
  middleNotes: string;
  baseNotes: string;
  bestFor: string;
}

export function parseFragranceDescription(raw?: string): FragranceNotesParsed {
  if (!raw) {
    return { story: "", topNotes: "", middleNotes: "", baseNotes: "", bestFor: "" };
  }
  const lines = raw.split(/\r?\n/);
  const storyLines: string[] = [];
  let topNotes = "";
  let middleNotes = "";
  let baseNotes = "";
  let bestFor = "";

  for (const line of lines) {
    const trimmed = line.trim();
    const topMatch = trimmed.match(/^(?:[-*]\s*)?Top Notes(?:\s*\([^)]+\))?:\s*(.+)$/i);
    const midMatch = trimmed.match(/^(?:[-*]\s*)?Middle Notes(?:\s*\([^)]+\))?:\s*(.+)$/i);
    const baseMatch = trimmed.match(/^(?:[-*]\s*)?Base Notes(?:\s*\([^)]+\))?:\s*(.+)$/i);
    const bestMatch = trimmed.match(/^(?:[-*]\s*)?Best For(?:\s*\([^)]+\))?:\s*(.+)$/i);

    if (topMatch) topNotes = topMatch[1].trim();
    else if (midMatch) middleNotes = midMatch[1].trim();
    else if (baseMatch) baseNotes = baseMatch[1].trim();
    else if (bestMatch) bestFor = bestMatch[1].trim();
    else if (!/^Fragrance Notes:?$/i.test(trimmed)) {
      storyLines.push(line);
    }
  }

  return {
    story: storyLines.join("\n").replace(/\n{3,}/g, "\n\n").trim(),
    topNotes,
    middleNotes,
    baseNotes,
    bestFor,
  };
}

export function composeFragranceDescription(parts: FragranceNotesParsed): string {
  const blocks: string[] = [];
  if (parts.story.trim()) blocks.push(parts.story.trim());
  const noteLines: string[] = [];
  if (parts.topNotes.trim()) noteLines.push(`Top Notes: ${parts.topNotes.trim()}`);
  if (parts.middleNotes.trim()) noteLines.push(`Middle Notes: ${parts.middleNotes.trim()}`);
  if (parts.baseNotes.trim()) noteLines.push(`Base Notes: ${parts.baseNotes.trim()}`);
  if (parts.bestFor.trim()) noteLines.push(`Best For: ${parts.bestFor.trim()}`);
  if (noteLines.length > 0) blocks.push(noteLines.join("\n"));
  return blocks.join("\n\n");
}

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

interface DbProductRow {
  id: string;
  slug: string;
  name: string;
  urdu_name: string | null;
  category: string;
  audience: string | null;
  size: string | null;
  longevity: string | null;
  best_seller: boolean | null;
  new_arrival: boolean | null;
  price: number | null;
  old_price: number | null;
  images: string[] | null;
  sizes: ProductSizeOption[] | null;
  scent_family: string | null;
  description: string | null;
  featured: boolean | null;
  in_stock: boolean | null;
}

export function mapDbRowToProduct(row: DbProductRow): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    urduName: row.urdu_name || "",
    category: row.category as CategorySlug,
    audience: (row.audience || "") as Audience,
    size: row.size || "",
    longevity: row.longevity || "",
    bestSeller: Boolean(row.best_seller),
    newArrival: Boolean(row.new_arrival),
    price: row.price,
    oldPrice: row.old_price,
    images: Array.isArray(row.images) ? row.images : [],
    sizes: Array.isArray(row.sizes) ? row.sizes : [],
    scentFamily: (row.scent_family || "") as ScentFamily,
    description: row.description || "",
    featured: Boolean(row.featured),
    inStock: row.in_stock !== false,
  };
}

export function mapProductToDbRow(p: Product, sortOrder = 0) {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    urdu_name: p.urduName || "",
    category: p.category,
    audience: p.audience || "",
    size: p.size || "",
    longevity: p.longevity || "",
    best_seller: Boolean(p.bestSeller),
    new_arrival: Boolean(p.newArrival),
    price: p.price,
    old_price: p.oldPrice,
    images: p.images || [],
    sizes: p.sizes || [],
    scent_family: p.scentFamily || "",
    description: p.description || "",
    featured: Boolean(p.featured),
    in_stock: p.inStock !== false,
    sort_order: sortOrder,
    updated_at: new Date().toISOString(),
  };
}

export const fetchAllProducts = cache(async (): Promise<Product[]> => {
  if (!isSupabaseConfigured()) {
    return products;
  }
  try {
    const supabase = getSupabasePublic();
    if (!supabase) return products;
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (error || !data || data.length === 0) {
      return products;
    }
    return (data as DbProductRow[]).map(mapDbRowToProduct);
  } catch {
    return products;
  }
});

export async function fetchProductBySlug(slug: string): Promise<Product | undefined> {
  const list = await fetchAllProducts();
  return list.find((p) => p.slug === slug);
}

export function getAllProducts(): Product[] {
  return products;
}

export function matchesCategory(product: Product, category: string): boolean {
  if (category === "all") return true;
  if (category === "branded-perfumes") {
    return (
      product.category === "branded-perfumes" ||
      product.category === "mens-perfumes" ||
      product.category === "womens-perfumes" ||
      product.category === "unisex-perfumes" ||
      product.category === "janan-perfumes"
    );
  }
  if (category === "men" || category === "mens-perfumes") {
    return product.category === "mens-perfumes";
  }
  if (category === "women" || category === "womens-perfumes") {
    return product.category === "womens-perfumes";
  }
  if (category === "unisex" || category === "unisex-perfumes") {
    return product.category === "unisex-perfumes";
  }
  if (category === "attars") {
    return (
      product.category === "attars" ||
      product.category === "mens-attars" ||
      product.category === "womens-attars" ||
      product.category === "unisex-attars" ||
      product.category === "top-selling-ittars"
    );
  }
  if (category === "top-selling-ittars") {
    return (
      product.category === "top-selling-ittars" ||
      ((product.category === "attars" ||
        product.category === "mens-attars" ||
        product.category === "womens-attars" ||
        product.category === "unisex-attars") &&
        Boolean(product.bestSeller))
    );
  }
  if (category === "oud") {
    return (
      product.category === "oud" ||
      product.category === "everyday-oud" ||
      product.category === "traditional-oud" ||
      product.category === "premium-oud-oil"
    );
  }
  return product.category === category;
}

export function getProductsByCategory(category: CategorySlug): Product[] {
  return products.filter((p) => matchesCategory(p, category));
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
