import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { type CategorySlug } from "@/lib/brand";
import { fetchAllProducts, getCategoryInfo, matchesCategory } from "@/lib/products";
import { ShopCatalog } from "@/components/ShopCatalog";
import { getHeroImageForCategory, PageHero } from "@/components/PageHero";

export const dynamic = "force-dynamic";

interface CollectionPageProps {
  params: Promise<{ category: string }>;
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { category } = await params;
  const info = getCategoryInfo(category);
  if (!info) return { title: "Collection" };
  return {
    title: info.name,
    description: `${info.name} collection at Ali Bhai Attar House. TCS nationwide delivery.`,
  };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { category } = await params;
  const info = getCategoryInfo(category);
  if (!info) notFound();

  const allProducts = await fetchAllProducts();
  const items = allProducts.filter((p) => matchesCategory(p, info.slug));
  const heroImage = getHeroImageForCategory(info.slug, items[0]?.images?.[0]);

  return (
    <div>
      <PageHero
        title={info.name}
        urduSubtitle={info.urduName}
        description={info.description}
        image={heroImage}
        backHref="/shop"
        posterKey={info.slug}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <ShopCatalog products={items} fixedCategory={info.slug as CategorySlug} />
      </div>
    </div>
  );
}
