import type { MetadataRoute } from "next";
import { CATEGORIES } from "@/lib/brand";
import { fetchAllProducts } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ali-bhai-attar-house.vercel.app";
  const allProducts = await fetchAllProducts();

  const staticRoutes = [
    "",
    "/shop",
    "/about",
    "/contact",
    "/faqs",
    "/delivery-returns",
    "/privacy-terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const collectionRoutes = CATEGORIES.map((cat) => ({
    url: `${baseUrl}/collections/${cat.slug}`,
    lastModified: new Date(),
  }));

  const productRoutes = allProducts.map((p) => ({
    url: `${baseUrl}/products/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...collectionRoutes, ...productRoutes];
}
