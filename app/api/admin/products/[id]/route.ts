import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import {
  deleteProductInCatalog,
  fetchAdminProducts,
  updateProductInCatalog,
} from "@/lib/catalogPersistence";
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
    const currentList = await fetchAdminProducts();
    const current = currentList.find((p) => p.id === id);

    if (!current) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    const nextCategory = updates.category || current.category;
    const { sub } = getMainCategoryForSubcategory(nextCategory);
    const isFragrance = sub.fieldGroup === "fragrance";

    let nextAudience = isFragrance ? (updates.audience ?? current.audience ?? "") : "";
    if (sub.slug === "mens-perfumes") nextAudience = "men";
    else if (sub.slug === "womens-perfumes") nextAudience = "women";
    else if (sub.slug === "unisex-perfumes") nextAudience = "unisex";

    const updated: Product = {
      ...current,
      ...updates,
      id: current.id,
      slug: current.slug,
      category: sub.slug,
      name: (updates.name ?? current.name).trim(),
      urduName: (updates.urduName ?? current.urduName ?? "").trim(),
      audience: nextAudience,
      size: (updates.size ?? current.size ?? "").trim(),
      longevity: isFragrance ? (updates.longevity ?? current.longevity ?? "").trim() : "",
      scentFamily: isFragrance ? (updates.scentFamily ?? current.scentFamily ?? "") : "",
      sizes: isFragrance ? (updates.sizes ?? current.sizes ?? []) : [],
      description: (updates.description ?? current.description ?? "").trim(),
      price: updates.price !== undefined ? updates.price : current.price,
      oldPrice: updates.oldPrice !== undefined ? updates.oldPrice : current.oldPrice,
    };

    const { products, persist } = await updateProductInCatalog(updated);
    return NextResponse.json({ product: updated, products, persist });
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
    const currentList = await fetchAdminProducts();
    const target = currentList.find((p) => p.id === id);

    if (!target) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    const { products, persist } = await deleteProductInCatalog(id, target.name);
    return NextResponse.json({ products, persist });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to delete product.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
