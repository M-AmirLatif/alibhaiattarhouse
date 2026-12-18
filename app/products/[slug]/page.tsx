import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fetchAllProducts, formatPKR, matchesCategory } from "@/lib/products";
import { ProductDetailView } from "@/components/ProductDetailView";
import { ProductCard } from "@/components/ProductCard";
import { BackButton } from "@/components/BackButton";

export const dynamic = "force-dynamic";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const all = await fetchAllProducts();
  const product = all.find((p) => p.slug === slug);
  if (!product) return { title: "Product" };

  const title = product.urduName ? `${product.name} (${product.urduName})` : product.name;
  const priceText = product.price !== null ? `${formatPKR(product.price)} — ` : "";
  const description =
    product.description ||
    `${priceText}${product.name} at Ali Bhai Attar House. Advance Payment Only via TCS with a free sample on every order.`;
  const image = product.images[0];

  return {
    title: product.name,
    description,
    openGraph: {
      title,
      description,
      images: image ? [{ url: image, width: 1200, height: 1200, alt: product.name }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const allProducts = await fetchAllProducts();
  const product = allProducts.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = allProducts
    .filter((p) => p.id !== product.id && matchesCategory(p, product.category))
    .slice(0, 4);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    description: product.description || `${product.name} — Ali Bhai Attar House`,
    brand: {
      "@type": "Brand",
      name: "Ali Bhai Attar House",
    },
    ...(product.price !== null
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "PKR",
            price: product.price,
            availability: product.inStock
              ? "https://schema.org/InStock"
              : "https://schema.org/OutOfStock",
          },
        }
      : {}),
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 space-y-4 sm:space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <div>
        <BackButton fallbackHref={`/collections/${product.category}`} />
      </div>
      <ProductDetailView product={product} />

      {related.length > 0 && (
        <section className="pt-8 sm:pt-12 border-t border-warm-border">
          <h2 className="font-serif-display text-2xl sm:text-3xl text-espresso font-semibold uppercase tracking-wide text-center mb-8">
            More From This Collection
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
