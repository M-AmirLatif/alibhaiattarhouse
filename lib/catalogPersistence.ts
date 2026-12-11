import fs from "node:fs";
import path from "node:path";
import type { Product } from "@/lib/products";

const REPO_OWNER = process.env.GITHUB_REPO_OWNER || "M-AmirLatif";
const REPO_NAME = process.env.GITHUB_REPO_NAME || "alibhaiattarhouse";
const REPO_BRANCH = process.env.GITHUB_REPO_BRANCH || "main";

export interface PersistResult {
  ok: boolean;
  mode: "local" | "github" | "local+github";
  message: string;
}

export function readProductsFromDisk(): Product[] {
  const filePath = path.join(process.cwd(), "data", "products.json");
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw) as Product[];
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

export async function saveProductsCatalog(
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
      message:
        "Saved to GitHub. Vercel will automatically rebuild and publish changes in ~30 seconds.",
    };
  }

  if (isVercel) {
    throw new Error(
      "Live saving on Vercel requires GITHUB_TOKEN in Vercel Project Environment Variables."
    );
  }

  return {
    ok: true,
    mode: "local",
    message: "Saved to local data/products.json.",
  };
}

export async function saveUploadedProductImage(
  assetFolder: string,
  fileName: string,
  buffer: Buffer
): Promise<string> {
  const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, "-");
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
      "Live image upload on Vercel requires GITHUB_TOKEN in Vercel Project Environment Variables."
    );
  }

  return `/images/products/${assetFolder}/${safeName}`;
}
