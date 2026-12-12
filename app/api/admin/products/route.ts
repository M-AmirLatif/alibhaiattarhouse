import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { createProductInCatalog, fetchAdminProducts } from "@/lib/catalogPersistence";
import { getMainCategoryForSubcategory } from "@/lib/catalogSchema";
import type { Product } from "@/lib/products";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const products = await fetchAdminProducts();
  return NextResponse.json({ products });
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const incoming = (await req.json()) as Partial<Product>;
    if (!incoming.name || !incoming.name.trim()) {
      return NextResponse.json({ error: "Product name is required." }, { status: 400 });
    }
    if (!incoming.category) {
      return NextResponse.json({ error: "Subcategory is required." }, { status: 400 });
    }
    if (typeof incoming.price !== "number" || incoming.price <= 0) {
      return NextResponse.json(
        { error: "Price (PKR) is required and must be greater than 0." },
        { status: 400 }
      );
    }
    if (!Array.isArray(incoming.images) || incoming.images.length === 0) {
      return NextResponse.json(
        { error: "At least one product image is required." },
        { status: 400 }
      );
    }

    const existing = await fetchAdminProducts();
    const { sub } = getMainCategoryForSubcategory(incoming.category);
    const baseSlug = slugify(incoming.name) || `${sub.slug}-item`;
    let uniqueSlug = baseSlug;
    let counter = 2;
    while (existing.some((p) => p.slug === uniqueSlug || p.id === uniqueSlug)) {
      uniqueSlug = `${baseSlug}-${counter}`;
      counter += 1;
    }

    const isFragrance = sub.fieldGroup === "fragrance";

    const newProduct: Product = {
      id: uniqueSlug,
      slug: uniqueSlug,
      name: incoming.name.trim(),
      urduName: (incoming.urduName || "").trim(),
      category: sub.slug,
      audience: isFragrance ? incoming.audience || "" : "",
      size: (incoming.size || "").trim(),
      longevity: isFragrance ? (incoming.longevity || "").trim() : "",
      bestSeller: sub.slug === "top-selling-ittars" ? true : Boolean(incoming.bestSeller),
      newArrival: Boolean(incoming.newArrival),
      price: typeof incoming.price === "number" ? incoming.price : null,
      oldPrice: typeof incoming.oldPrice === "number" ? incoming.oldPrice : null,
      images: Array.isArray(incoming.images) && incoming.images.length > 0 ? incoming.images : [],
      sizes: isFragrance && Array.isArray(incoming.sizes) ? incoming.sizes : [],
      scentFamily: isFragrance ? incoming.scentFamily || "" : "",
      description: (incoming.description || "").trim(),
      featured: Boolean(incoming.featured),
      inStock: incoming.inStock !== false,
    };

    const { products, persist } = await createProductInCatalog(newProduct);
    return NextResponse.json({ product: newProduct, products, persist });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create product.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
