import type { Metadata } from "next";
import { fetchAllProducts } from "@/lib/products";
import { ShopCatalog } from "@/components/ShopCatalog";
import { PageHero } from "@/components/PageHero";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop All",
  description:
    "Browse pure attars, oud, perfumes, tasbeeh, and empty attar bottles from Ali Bhai Attar House. Nationwide TCS delivery with Advance Payment.",
};

export default async function ShopPage() {
  const products = await fetchAllProducts();

  return (
    <div>
      <PageHero
        eyebrow="Complete Collection"
        title="Shop All"
        description="Pure attars, oud, perfumes, tasbeeh, and traditional bottles — with a free sample on every order."
        image="/images/banners/boutique-shop.jpg"
        backHref="/"
        posterKey="shop"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <ShopCatalog products={products} />
      </div>
    </div>
  );
}
