import type { Metadata } from "next";
import { fetchAllProducts } from "@/lib/products";
import { ShopCatalog } from "@/components/ShopCatalog";
import { BackButton } from "@/components/BackButton";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop All",
  description:
    "Browse pure attars, oud, perfumes, tasbeeh, and empty attar bottles from Ali Bhai Attar House. Nationwide TCS delivery with Advance Payment.",
};

export default async function ShopPage() {
  const products = await fetchAllProducts();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="mb-6">
        <BackButton fallbackHref="/" />
      </div>
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold-deep">
          Complete Collection
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl text-espresso font-semibold uppercase tracking-wide">
          Shop All
        </h1>
        <p className="text-sm text-umber">
          Pure attars, oud, perfumes, tasbeeh, and traditional bottles — with a free sample on
          every order.
        </p>
      </div>

      <ShopCatalog products={products} />
    </div>
  );
}
