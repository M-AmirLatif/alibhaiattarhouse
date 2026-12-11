import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import { readProductsFromDisk, saveProductsCatalog } from "@/lib/catalogPersistence";
import { getMainCategoryForSubcategory } from "@/lib/catalogSchema";
import type { Product } from "@/lib/products";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const updates = (await req.json()) as Partial<Product>;
    const products = readProductsFromDisk();
    const index = products.findIndex((p) => p.id === id);

    if (index === -1) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    const current = products[index];
    const nextCategory = updates.category || current.category;
    const { sub } = getMainCategoryForSubcategory(nextCategory);
    const isFragrance = sub.fieldGroup === "fragrance";

    const updated: Product = {
      ...current,
      ...updates,
      id: current.id,
      slug: current.slug,
      category: sub.slug,
      name: (updates.name ?? current.name).trim(),
      urduName: (updates.urduName ?? current.urduName ?? "").trim(),
      audience: isFragrance ? (updates.audience ?? current.audience ?? "") : "",
      size: (updates.size ?? current.size ?? "").trim(),
      longevity: isFragrance ? (updates.longevity ?? current.longevity ?? "").trim() : "",
      scentFamily: isFragrance ? (updates.scentFamily ?? current.scentFamily ?? "") : "",
      sizes: isFragrance ? (updates.sizes ?? current.sizes ?? []) : [],
      description: (updates.description ?? current.description ?? "").trim(),
      price: updates.price !== undefined ? updates.price : current.price,
      oldPrice: updates.oldPrice !== undefined ? updates.oldPrice : current.oldPrice,
    };

    const nextProducts = [...products];
    nextProducts[index] = updated;

    const result = await saveProductsCatalog(
      nextProducts,
      `Admin: update product ${updated.name} (${updated.category})`
    );

    return NextResponse.json({ product: updated, products: nextProducts, persist: result });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update product.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const products = readProductsFromDisk();
    const target = products.find((p) => p.id === id);

    if (!target) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    const nextProducts = products.filter((p) => p.id !== id);
    const result = await saveProductsCatalog(
      nextProducts,
      `Admin: delete product ${target.name}`
    );

    return NextResponse.json({ products: nextProducts, persist: result });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to delete product.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
