import fs from "node:fs";
import path from "node:path";
import { revalidatePath } from "next/cache";
import {
  mapDbRowToProduct,
  mapProductToDbRow,
  type Product,
} from "@/lib/products";
import { getSupabaseAdmin, isSupabaseAdminConfigured } from "@/lib/supabase";

const REPO_OWNER = process.env.GITHUB_REPO_OWNER || "M-AmirLatif";
const REPO_NAME = process.env.GITHUB_REPO_NAME || "alibhaiattarhouse";
const REPO_BRANCH = process.env.GITHUB_REPO_BRANCH || "main";

export interface PersistResult {
  ok: boolean;
  mode: "supabase" | "local" | "github" | "local+github";
  message: string;
}

export function readProductsFromDisk(): Product[] {
  const filePath = path.join(process.cwd(), "data", "products.json");
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw) as Product[];
}

export async function fetchAdminProducts(): Promise<Product[]> {
  if (isSupabaseAdminConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (!error && data) {
        if (data.length === 0) {
          // Auto-seed Supabase from data/products.json on first run
          const seed = readProductsFromDisk();
          const rows = seed.map((p, idx) => mapProductToDbRow(p, idx + 1));
          const { error: seedError } = await supabase.from("products").upsert(rows);
          if (!seedError) {
            return seed;
          }
        } else {
          return data.map(mapDbRowToProduct);
        }
      }
    }
  }
  return readProductsFromDisk();
}

function revalidateStorefront(slug?: string) {
  try {
    revalidatePath("/", "layout");
    revalidatePath("/shop");
    if (slug) revalidatePath(`/products/${slug}`);
  } catch {
    // Ignore outside request context
  }
}

async function commitFileToGitHub(
  repoPath: string,
  base64Content: string,
  commitMessage: string
): Promise<void> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    throw new Error("GITHUB_TOKEN is not configured.");
  }

  const apiUrl = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${repoPath}`;
  const headers = {
    Authorization: `Bearer ${token}`,
    Accept: "application/vnd.github+json",
    "Content-Type": "application/json",
    "User-Agent": "ali-bhai-attar-house-admin",
  };

  let existingSha: string | undefined;
  const getRes = await fetch(`${apiUrl}?ref=${REPO_BRANCH}`, { headers, cache: "no-store" });
  if (getRes.ok) {
    const data = (await getRes.json()) as { sha?: string };
    existingSha = data.sha;
  }

  const putRes = await fetch(apiUrl, {
    method: "PUT",
    headers,
    body: JSON.stringify({
      message: commitMessage,
      content: base64Content,
      branch: REPO_BRANCH,
      ...(existingSha ? { sha: existingSha } : {}),
    }),
  });

  if (!putRes.ok) {
    const errText = await putRes.text();
    throw new Error(`GitHub API error (${putRes.status}): ${errText}`);
  }
}

export async function createProductInCatalog(
  newProduct: Product
): Promise<{ products: Product[]; persist: PersistResult }> {
  if (isSupabaseAdminConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      const row = mapProductToDbRow(newProduct, 0);
      const { error } = await supabase.from("products").insert(row);
      if (error) throw new Error(`Supabase insert failed: ${error.message}`);
      revalidateStorefront(newProduct.slug);
      const products = await fetchAdminProducts();
      return {
        products,
        persist: {
          ok: true,
          mode: "supabase",
          message: "Saved instantly! New product is live on the website right now.",
        },
      };
    }
  }

  const current = readProductsFromDisk();
  const nextProducts = [newProduct, ...current];
  const persist = await saveProductsFallback(
    nextProducts,
    `Admin: add product ${newProduct.name} (${newProduct.category})`
  );
  revalidateStorefront(newProduct.slug);
  return { products: nextProducts, persist };
}

export async function updateProductInCatalog(
  updated: Product
): Promise<{ products: Product[]; persist: PersistResult }> {
  if (isSupabaseAdminConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      const row = mapProductToDbRow(updated, 0);
      const { error } = await supabase.from("products").upsert(row, { onConflict: "id" });
      if (error) throw new Error(`Supabase update failed: ${error.message}`);
      revalidateStorefront(updated.slug);
      const products = await fetchAdminProducts();
      return {
        products,
        persist: {
          ok: true,
          mode: "supabase",
          message: "Saved instantly! Changes are live on the website right now.",
        },
      };
    }
  }

  const current = readProductsFromDisk();
  const nextProducts = current.map((p) => (p.id === updated.id ? updated : p));
  const persist = await saveProductsFallback(
    nextProducts,
    `Admin: update product ${updated.name} (${updated.category})`
  );
  revalidateStorefront(updated.slug);
  return { products: nextProducts, persist };
}

export async function deleteProductInCatalog(
  id: string,
  name: string
): Promise<{ products: Product[]; persist: PersistResult }> {
  if (isSupabaseAdminConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      const { error } = await supabase.from("products").delete().eq("id", id);
      if (error) throw new Error(`Supabase delete failed: ${error.message}`);
      revalidateStorefront();
      const products = await fetchAdminProducts();
      return {
        products,
        persist: {
          ok: true,
          mode: "supabase",
          message: `Deleted "${name}" instantly from the live website.`,
        },
      };
    }
  }

  const current = readProductsFromDisk();
  const nextProducts = current.filter((p) => p.id !== id);
  const persist = await saveProductsFallback(nextProducts, `Admin: delete product ${name}`);
  revalidateStorefront();
  return { products: nextProducts, persist };
}

async function saveProductsFallback(
  products: Product[],
  commitMessage: string
): Promise<PersistResult> {
  const jsonText = JSON.stringify(products, null, 2) + "\n";
  const isVercel = process.env.VERCEL === "1";
  const hasGitHub = Boolean(process.env.GITHUB_TOKEN);

  if (!isVercel) {
    const filePath = path.join(process.cwd(), "data", "products.json");
    fs.writeFileSync(filePath, jsonText, "utf8");
  }

  if (hasGitHub) {
    await commitFileToGitHub(
      "data/products.json",
      Buffer.from(jsonText, "utf8").toString("base64"),
      commitMessage
    );
    return {
      ok: true,
      mode: isVercel ? "github" : "local+github",
      message: "Saved to GitHub. Vercel will rebuild in ~30s.",
    };
  }

  if (isVercel) {
    throw new Error(
      "Add NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY in Vercel Env Vars for instant saves."
    );
  }

  return {
    ok: true,
    mode: "local",
    message: "Saved to local data/products.json.",
  };
}

export async function createSignedProductImageUpload(
  assetFolder: string,
  fileName: string
): Promise<{ signedUrl: string; token: string; path: string; publicUrl: string } | null> {
  if (!isSupabaseAdminConfigured()) return null;
  const supabase = getSupabaseAdmin();
  if (!supabase) return null;

  const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, "-");
  const storagePath = `${assetFolder}/${safeName}`;
  const { data, error } = await supabase.storage
    .from("product-images")
    .createSignedUploadUrl(storagePath, { upsert: true });

  if (error || !data) {
    throw new Error(`Supabase signed upload failed: ${error?.message || "unknown error"}`);
  }

  const { data: pub } = supabase.storage.from("product-images").getPublicUrl(storagePath);
  return {
    signedUrl: data.signedUrl,
    token: data.token,
    path: data.path,
    publicUrl: pub.publicUrl,
  };
}

export async function saveUploadedProductImage(
  assetFolder: string,
  fileName: string,
  buffer: Buffer,
  contentType = "image/jpeg"
): Promise<string> {
  const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, "-");

  if (isSupabaseAdminConfigured()) {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      const storagePath = `${assetFolder}/${safeName}`;
      const { error } = await supabase.storage
        .from("product-images")
        .upload(storagePath, buffer, { contentType, upsert: true });
      if (error) {
        throw new Error(`Supabase image upload failed: ${error.message}`);
      }
      const { data } = supabase.storage.from("product-images").getPublicUrl(storagePath);
      return data.publicUrl;
    }
  }

  const isVercel = process.env.VERCEL === "1";
  const hasGitHub = Boolean(process.env.GITHUB_TOKEN);

  if (!isVercel) {
    const assetPath = path.join(process.cwd(), "assets", "products", assetFolder, safeName);
    const publicPath = path.join(
      process.cwd(),
      "public",
      "images",
      "products",
      assetFolder,
      safeName
    );
    fs.mkdirSync(path.dirname(assetPath), { recursive: true });
    fs.mkdirSync(path.dirname(publicPath), { recursive: true });
    fs.writeFileSync(assetPath, buffer);
    fs.writeFileSync(publicPath, buffer);
  }

  if (hasGitHub) {
    await commitFileToGitHub(
      `assets/products/${assetFolder}/${safeName}`,
      buffer.toString("base64"),
      `Admin: upload product image ${assetFolder}/${safeName}`
    );
  } else if (isVercel) {
    throw new Error(
      "Add NEXT_PUBLIC_SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY in Vercel Env Vars for instant image uploads."
    );
  }

  return `/images/products/${assetFolder}/${safeName}`;
}
