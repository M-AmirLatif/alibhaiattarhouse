import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/adminAuth";
import {
  createSignedProductImageUpload,
  saveUploadedProductImage,
} from "@/lib/catalogPersistence";
import { getMainCategoryForSubcategory } from "@/lib/catalogSchema";

function buildSafeFileName(rawName: string): string {
  const ext = rawName.includes(".")
    ? rawName.slice(rawName.lastIndexOf(".")).toLowerCase()
    : ".jpg";
  const base = rawName
    .replace(/\.[^.]+$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  const random = Math.random().toString(36).slice(2, 6);
  return `${base || "product"}-${Date.now()}-${random}${ext}`;
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const reqContentType = req.headers.get("content-type") || "";

    if (reqContentType.includes("application/json")) {
      const body = (await req.json()) as { category?: string; fileName?: string };
      const category = String(body.category || "attars");
      const { sub } = getMainCategoryForSubcategory(category);
      const fileName = buildSafeFileName(String(body.fileName || "product.webp"));
      const signed = await createSignedProductImageUpload(sub.assetFolder, fileName);
      if (!signed) {
        return NextResponse.json({ direct: false });
      }
      return NextResponse.json({ direct: true, ...signed });
    }

    const formData = await req.formData();
    const file = formData.get("file");
    const category = String(formData.get("category") || "attars");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Image file is required." }, { status: 400 });
    }

    const { sub } = getMainCategoryForSubcategory(category);
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const fileName = buildSafeFileName(file.name);

    const url = await saveUploadedProductImage(
      sub.assetFolder,
      fileName,
      buffer,
      file.type || "image/jpeg"
    );
    return NextResponse.json({ url });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Image upload failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
