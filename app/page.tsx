import { fetchAllProducts, matchesCategory } from "@/lib/products";
import { HomeContent } from "@/components/HomeContent";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const allProducts = await fetchAllProducts();
  const bestSellers = allProducts.filter((p) => Boolean(p.bestSeller));
  const newArrivals = allProducts.filter((p) => Boolean(p.newArrival));
  const featuredProducts = allProducts.filter((p) => Boolean(p.featured));
  const attars = allProducts.filter((p) => matchesCategory(p, "attars")).slice(0, 4);
  const oud = allProducts.filter((p) => matchesCategory(p, "oud")).slice(0, 4);
  const tasbeeh = allProducts.filter((p) => matchesCategory(p, "tasbeeh")).slice(0, 4);
  const bottles = allProducts.filter((p) => matchesCategory(p, "empty-bottles")).slice(0, 4);

  return (
    <HomeContent
      allProducts={allProducts}
      bestSellers={bestSellers}
      newArrivals={newArrivals}
      featuredProducts={featuredProducts}
      attars={attars}
      oud={oud}
      tasbeeh={tasbeeh}
      bottles={bottles}
    />
  );
}
