import {
  getAllProducts,
  getBestSellers,
  getNewArrivals,
  getProductsByCategory,
} from "@/lib/products";
import { HomeContent } from "@/components/HomeContent";

export default function HomePage() {
  const allProducts = getAllProducts();
  const bestSellers = getBestSellers();
  const newArrivals = getNewArrivals();
  const attars = getProductsByCategory("attars").slice(0, 4);
  const oud = getProductsByCategory("oud").slice(0, 4);
  const tasbeeh = getProductsByCategory("tasbeeh").slice(0, 4);
  const bottles = getProductsByCategory("empty-bottles").slice(0, 4);

  return (
    <HomeContent
      allProducts={allProducts}
      bestSellers={bestSellers}
      newArrivals={newArrivals}
      attars={attars}
      oud={oud}
      tasbeeh={tasbeeh}
      bottles={bottles}
    />
  );
}
