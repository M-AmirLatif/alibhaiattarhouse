import Link from "next/link";
import Image from "next/image";
import { Gift, ShieldCheck, Star, Truck, Wallet } from "lucide-react";
import { BRAND, GOOGLE_REVIEWS } from "@/lib/brand";
import { getAllProducts, getProductsByCategory } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { ScentQuiz } from "@/components/ScentQuiz";

export default function HomePage() {
  const allProducts = getAllProducts();
  const attars = getProductsByCategory("attars").slice(0, 4);
  const oud = getProductsByCategory("oud").slice(0, 4);
  const janan = getProductsByCategory("janan-perfumes").slice(0, 4);
  const tasbeeh = getProductsByCategory("tasbeeh").slice(0, 4);
  const bottles = getProductsByCategory("empty-bottles").slice(0, 4);

  return (
    <div>
      {/* Full-Screen / Cinematic Hero */}
      <section className="relative min-h-[72vh] sm:min-h-[82vh] bg-espresso text-ivory flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/products/attars/attar1.jpg"
            alt="Ali Bhai Attar House Pure Attars and Oud"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/85 to-espresso/45" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-2xl space-y-6">
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-gold-light">
              Lahore Rd, Raiwind • Trusted Since {BRAND.trustedSince}
            </p>
            <h1 className="font-serif-display text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.06] tracking-wide">
              Pure Attars &amp; Traditional Oud
            </h1>
            <p className="text-sm sm:text-base text-ivory/85 leading-relaxed max-w-xl">
              Concentrated perfume oils, oud, and traditional fragrances — delivered nationwide via
              TCS with Cash on Delivery and a free sample with every order.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center px-8 py-3.5 border border-gold-light text-ivory hover:bg-gold hover:text-espresso hover:border-gold text-xs uppercase tracking-[0.22em] font-medium transition-colors"
              >
                Shop Now
              </Link>
              <Link
                href="/collections/attars"
                className="inline-flex items-center justify-center px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-gold-light hover:text-ivory transition-colors underline underline-offset-8"
              >
                Explore Attars
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="bg-alabaster border-b border-warm-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 grid grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-espresso">
          <div className="flex items-start sm:items-center gap-2.5 justify-start">
            <Gift className="w-4 h-4 text-gold-deep shrink-0 mt-0.5 sm:mt-0" />
            <span className="tracking-wide">{BRAND.freeSampleHighlight}</span>
          </div>
          <div className="flex items-start sm:items-center gap-2.5 justify-start">
            <Truck className="w-4 h-4 text-gold-deep shrink-0 mt-0.5 sm:mt-0" />
            <span className="tracking-wide">{BRAND.shipping}</span>
          </div>
          <div className="flex items-start sm:items-center gap-2.5 justify-start">
            <Wallet className="w-4 h-4 text-gold-deep shrink-0 mt-0.5 sm:mt-0" />
            <span className="tracking-wide">{BRAND.paymentMethod}</span>
          </div>
          <div className="flex items-start sm:items-center gap-2.5 justify-start">
            <ShieldCheck className="w-4 h-4 text-gold-deep shrink-0 mt-0.5 sm:mt-0" />
            <span className="tracking-wide">
              {BRAND.googleRating.score} ★ Google ({BRAND.googleRating.count} reviews)
            </span>
          </div>
        </div>
      </section>

      {/* Attars Section (Main Product) */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-10">
            <h2 className="font-serif-display text-3xl sm:text-4xl uppercase tracking-[0.14em] text-espresso font-semibold">
              Pure Attars
            </h2>
            <div>
              <Link
                href="/collections/attars"
                className="inline-block px-5 py-2 border border-warm-border bg-alabaster hover:border-espresso text-[11px] uppercase tracking-[0.2em] text-espresso transition-colors"
              >
                View All
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {attars.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Oud Collection */}
      <section className="py-16 sm:py-20 bg-alabaster border-y border-warm-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-10">
            <h2 className="font-serif-display text-3xl sm:text-4xl uppercase tracking-[0.14em] text-espresso font-semibold">
              Oud Collection
            </h2>
            <div>
              <Link
                href="/collections/oud"
                className="inline-block px-5 py-2 border border-warm-border bg-ivory hover:border-espresso text-[11px] uppercase tracking-[0.2em] text-espresso transition-colors"
              >
                View All
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {oud.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Full-Width Editorial Banner */}
      <section className="relative bg-espresso text-ivory py-20 sm:py-24 overflow-hidden">
        <Image
          src="/images/products/attars/attar1.jpg"
          alt="Free sample with every order"
          fill
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <p className="text-[11px] uppercase tracking-[0.26em] text-gold-light">
            {BRAND.freeSampleHighlight}
          </p>
          <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold tracking-wide">
            Original Fragrances, Delivered Nationwide
          </h2>
          <p className="text-sm text-ivory/80 max-w-xl mx-auto leading-relaxed">
            Every parcel is packed with care and dispatched via {BRAND.shipping}. Pay conveniently
            with {BRAND.paymentMethod}.
          </p>
          <div className="pt-2">
            <Link
              href="/shop"
              className="inline-block px-8 py-3 bg-gold text-espresso hover:bg-gold-light text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
            >
              Browse Full Catalog
            </Link>
          </div>
        </div>
      </section>

      {/* Janan Perfumes (shown when items exist) */}
      {janan.length > 0 && (
        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-3 mb-10">
              <h2 className="font-serif-display text-3xl sm:text-4xl uppercase tracking-[0.14em] text-espresso font-semibold">
                Janan Perfumes
              </h2>
              <div>
                <Link
                  href="/collections/janan-perfumes"
                  className="inline-block px-5 py-2 border border-warm-border bg-alabaster hover:border-espresso text-[11px] uppercase tracking-[0.2em] text-espresso transition-colors"
                >
                  View All
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {janan.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tasbeeh & Empty Bottles */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {tasbeeh.length > 0 && (
            <div>
              <div className="text-center space-y-3 mb-10">
                <h2 className="font-serif-display text-3xl sm:text-4xl uppercase tracking-[0.14em] text-espresso font-semibold">
                  Tasbeeh
                </h2>
                <div>
                  <Link
                    href="/collections/tasbeeh"
                    className="inline-block px-5 py-2 border border-warm-border bg-alabaster hover:border-espresso text-[11px] uppercase tracking-[0.2em] text-espresso transition-colors"
                  >
                    View All
                  </Link>
                </div>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {tasbeeh.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}

          {bottles.length > 0 && (
            <div>
              <div className="text-center space-y-3 mb-10">
                <h2 className="font-serif-display text-3xl sm:text-4xl uppercase tracking-[0.14em] text-espresso font-semibold">
                  Empty Bottles
                </h2>
                <div>
                  <Link
                    href="/collections/empty-bottles"
                    className="inline-block px-5 py-2 border border-warm-border bg-alabaster hover:border-espresso text-[11px] uppercase tracking-[0.2em] text-espresso transition-colors"
                  >
                    View All
                  </Link>
                </div>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {bottles.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Conditional "Find Your Scent" Quiz (hidden until scentFamily tags exist in data/products.json) */}
      <ScentQuiz products={allProducts} />

      {/* About Us with Overlapping Images */}
      <section className="py-16 sm:py-24 bg-alabaster border-t border-warm-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5 max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold-deep">
              Raiwind, Lahore • Since {BRAND.trustedSince}
            </p>
            <h2 className="font-serif-display text-3xl sm:text-5xl text-espresso font-semibold tracking-wide">
              About {BRAND.name}
            </h2>
            <p className="text-sm sm:text-base text-umber leading-relaxed">
              Located on {BRAND.address}, {BRAND.name} is a traditional attar and perfume store
              dedicated to original products at reasonable prices, good packaging, and friendly
              service. Every order includes complimentary samples and nationwide TCS Cash on
              Delivery.
            </p>
            <div className="pt-2">
              <Link
                href="/about"
                className="inline-block px-7 py-3 border border-espresso text-espresso hover:bg-espresso hover:text-ivory text-xs uppercase tracking-[0.2em] transition-colors"
              >
                Read Our Story
              </Link>
            </div>
          </div>

          {/* Overlapping Images */}
          <div className="relative h-[380px] sm:h-[440px]">
            <div className="absolute left-0 bottom-0 w-[62%] h-[78%] border border-warm-border shadow-md overflow-hidden bg-sand">
              <Image
                src="/images/products/attars/attar2.jpg"
                alt="Traditional attar bottle"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 60vw, 350px"
                className="object-cover"
              />
            </div>
            <div className="absolute right-0 top-0 w-[56%] h-[74%] border-4 border-alabaster shadow-xl overflow-hidden bg-sand">
              <Image
                src="/images/products/oud/oud2.1.jpg"
                alt="Oud selection at Ali Bhai Attar House"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 55vw, 320px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Strip */}
      <section className="py-16 sm:py-20 bg-ivory border-t border-warm-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-alabaster border border-warm-border">
              <div className="flex items-center gap-0.5 text-gold-deep">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < 4 ? "fill-gold text-gold" : "fill-gold/40 text-gold"}`}
                  />
                ))}
              </div>
              <span className="text-xs font-semibold text-espresso">
                {BRAND.googleRating.score} out of 5
              </span>
              <span className="text-xs text-umber">
                ({BRAND.googleRating.count} Google reviews)
              </span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl text-espresso font-semibold tracking-wide">
              What Customers Say
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {GOOGLE_REVIEWS.map((review) => (
              <blockquote
                key={review.id}
                className="bg-alabaster border border-warm-border p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-0.5 text-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="text-sm text-espresso leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>
                <footer className="text-[11px] uppercase tracking-[0.16em] text-umber pt-2 border-t border-warm-border">
                  {review.source}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
