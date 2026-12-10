import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, type CategorySlug } from "@/lib/brand";
import { getCategoryInfo, getProductsByCategory } from "@/lib/products";
import { ShopCatalog } from "@/components/ShopCatalog";
import { BackButton } from "@/components/BackButton";

interface CollectionPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { category } = await params;
  const info = getCategoryInfo(category);
  if (!info) return { title: "Collection" };
  return {
    title: info.name,
    description: `${info.name} collection at Ali Bhai Attar House. TCS nationwide Cash on Delivery.`,
  };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { category } = await params;
  const info = getCategoryInfo(category);
  if (!info) notFound();

  const items = getProductsByCategory(info.slug as CategorySlug);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="mb-6">
        <BackButton fallbackHref="/shop" />
      </div>
      <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
        <p className="font-urdu text-xl text-gold-deep" dir="rtl">
          {info.urduName}
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl text-espresso font-semibold uppercase tracking-wide">
          {info.name}
        </h1>
        <p className="text-sm text-umber">{info.description}</p>
      </div>

      <ShopCatalog products={items} fixedCategory={info.slug} />
    </div>
  );
}
