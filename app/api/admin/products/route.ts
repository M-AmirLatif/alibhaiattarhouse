import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { readProductsFromDisk, saveProductsCatalog } from "@/lib/catalogPersistence";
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
  const products = readProductsFromDisk();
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

    const products = readProductsFromDisk();
    const { sub } = getMainCategoryForSubcategory(incoming.category);
    const baseSlug = slugify(incoming.name) || `${sub.slug}-item`;
    let uniqueSlug = baseSlug;
    let counter = 2;
    while (products.some((p) => p.slug === uniqueSlug || p.id === uniqueSlug)) {
      uniqueSlug = `${baseSlug}-${counter}`;
      counter += 1;
    }

    // Only keep fields relevant to the selected category's fieldGroup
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
      bestSeller: Boolean(incoming.bestSeller),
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

    const nextProducts = [newProduct, ...products];
    const result = await saveProductsCatalog(
      nextProducts,
      `Admin: add product ${newProduct.name} (${newProduct.category})`
    );

    return NextResponse.json({ product: newProduct, products: nextProducts, persist: result });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create product.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
