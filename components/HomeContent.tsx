"use client";

import Link from "next/link";
import Image from "next/image";
import { Gift, MessageCircle, Plus, ShieldCheck, Star, Truck, Wallet } from "lucide-react";
import { BRAND, GOOGLE_REVIEWS } from "@/lib/brand";
import type { Product } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { ScentQuiz } from "@/components/ScentQuiz";
import { useLanguage } from "@/components/LanguageContext";
import { useAdminMode } from "@/components/AdminModeContext";
import { ProductCornerLogo } from "@/components/ProductCornerLogo";

interface HomeContentProps {
  allProducts: Product[];
  bestSellers: Product[];
  newArrivals: Product[];
  featuredProducts?: Product[];
  attars: Product[];
  oud: Product[];
  tasbeeh: Product[];
  bottles: Product[];
}

const COLLECTION_CARDS = [
  {
    slug: "attars",
    title: "Pure Attars",
    urdu: "خالص عطر",
    subtitle: "Concentrated Perfume Oils",
    image: "/images/products/attars/2nd.jpg",
    contain: false,
  },
  {
    slug: "everyday-oud",
    title: "Everyday Oud",
    urdu: "روزمرہ عود",
    subtitle: "Daily Wear Oud",
    image: "/images/products/oud/oud1.1.jpg",
    contain: true,
  },
  {
    slug: "traditional-oud",
    title: "Traditional Oud",
    urdu: "روایتی عود",
    subtitle: "Classic Heritage",
    image: "/images/products/oud/oud2.1.jpg",
    contain: true,
  },
  {
    slug: "premium-oud-oil",
    title: "Premium Oud Oil",
    urdu: "پریمیم عود آئل",
    subtitle: "Pure Concentrated Oil",
    image: "/images/products/oud/oud3.1.jpg",
    contain: true,
  },
] as const;

export function HomeContent({
  allProducts,
  bestSellers,
  newArrivals,
  featuredProducts = [],
  attars,
  oud,
  tasbeeh,
  bottles,
}: HomeContentProps) {
  const { t } = useLanguage();
  const { isAdmin } = useAdminMode();

  const whatsappHeroUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    `Assalam-o-Alaikum ${BRAND.name}, I would like to place an order.`
  )}`;

  return (
    <div>
      {isAdmin && (
        <section className="bg-alabaster border-b border-warm-border py-5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-serif-display text-2xl sm:text-3xl text-espresso font-semibold uppercase tracking-wide">
                Storefront Catalog (Admin CRUD)
              </h1>
              <p className="text-xs text-umber">
                Showing product &amp; collection sections only — click Edit or Delete on any item.
              </p>
            </div>
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-espresso text-gold-light hover:bg-gold-deep hover:text-ivory text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Upload / Manage in Admin</span>
            </Link>
          </div>
        </section>
      )}

      {!isAdmin && (
        <>
          {/* Luxury Full-HD Flex Poster Hero */}
          <section className="bg-espresso text-ivory overflow-hidden border-b border-gold/40">
            {/* Integrated Poster Header Info (above product visual — never covering bottles) */}
            <div className="max-w-4xl mx-auto px-5 sm:px-8 pt-8 sm:pt-10 pb-5 sm:pb-7 text-center flex flex-col items-center space-y-2.5 sm:space-y-3.5">
              <p className="text-[10px] sm:text-xs uppercase tracking-[0.26em] text-gold-light font-semibold">
                {t("heroEyebrow")}
              </p>
              <h1 className="font-serif-display text-3xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] tracking-wide text-gold-light uppercase">
                {t("heroTitle")}
              </h1>
              <p className="text-xs sm:text-base text-ivory/90 leading-relaxed max-w-xl">
                {t("heroSubtitle")}
              </p>
              <div className="inline-block px-4 py-1.5 border border-gold/70 bg-espresso text-[10px] sm:text-xs uppercase tracking-[0.18em] text-gold-light font-medium">
                Free Sample On Every Order • Delivered Nationwide
              </div>
            </div>

            {/* Full-Lighted Full-HD Poster Visual */}
            <div className="relative w-full max-w-6xl mx-auto aspect-[16/9] sm:aspect-[21/9] overflow-hidden">
              <Image
                src="/images/banners/home-hero.jpg"
                alt="Ali Bhai Attar House Pure Attars and Oud"
                fill
                priority
                unoptimized
                sizes="(max-width: 1280px) 100vw, 1152px"
                className="object-cover object-center brightness-110 contrast-105 saturate-110"
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-espresso to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-espresso/80 to-transparent" />
            </div>

            {/* Action Buttons Below Poster */}
            <div className="max-w-4xl mx-auto px-5 py-5 sm:py-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center px-7 sm:px-8 py-3 border border-gold text-gold-light bg-espresso hover:bg-gold hover:text-espresso text-xs uppercase tracking-[0.22em] font-semibold transition-colors"
              >
                {t("shopNow")}
              </Link>
              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 bg-[#1e7e48] hover:bg-[#166337] text-white text-xs uppercase tracking-[0.2em] font-semibold transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>{t("orderOnWhatsapp")}</span>
              </a>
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
                <span className="tracking-wide">{t("advancePaymentOnly")}</span>
              </div>
              <div className="flex items-start sm:items-center gap-2.5 justify-start">
                <ShieldCheck className="w-4 h-4 text-gold-deep shrink-0 mt-0.5 sm:mt-0" />
                <span className="tracking-wide">
                  {BRAND.googleRating.score} ★ Google ({BRAND.googleRating.count} reviews)
                </span>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Shop by Collection: Men, Women, Unisex, Oud */}
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-2 mb-10">
            <p className="text-[11px] uppercase tracking-[0.26em] text-gold-deep">
              {BRAND.tagline}
            </p>
            <h2 className="font-serif-display text-3xl sm:text-4xl uppercase tracking-[0.14em] text-espresso font-semibold">
              {t("shopByCollection")}
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
            {COLLECTION_CARDS.map((card) => (
              <Link
                key={card.slug}
                href={`/collections/${card.slug}`}
                className="group flex flex-col border border-warm-border bg-alabaster hover:border-gold transition-colors overflow-hidden"
              >
                <div
                  className={`relative aspect-square w-full overflow-hidden ${
                    card.contain ? "bg-ivory" : "bg-sand"
                  }`}
                >
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    quality={95}
                    sizes="(max-width: 640px) 50vw, 33vw"
                    className={`${
                      card.contain ? "object-contain scale-105" : "object-cover"
                    } transition-transform duration-500 group-hover:scale-110`}
                  />
                  <ProductCornerLogo size="sm" />
                </div>
                <div className="p-4 sm:p-5 text-center space-y-1 border-t border-warm-border bg-ivory">
                  <p className="font-urdu text-sm sm:text-base text-gold-deep leading-snug" dir="rtl">
                    {card.urdu}
                  </p>
                  <h3 className="font-serif-display text-lg sm:text-2xl text-espresso group-hover:text-gold-deep transition-colors font-semibold uppercase tracking-[0.12em]">
                    {card.title}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-umber">
                    {card.subtitle}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      {bestSellers.length > 0 && (
        <section className="py-16 sm:py-20 bg-alabaster border-y border-warm-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-3 mb-10">
              <h2 className="font-serif-display text-3xl sm:text-4xl uppercase tracking-[0.14em] text-espresso font-semibold">
                {t("bestSellers")}
              </h2>
              <div>
                <Link
                  href="/shop"
                  className="inline-block px-5 py-2 border border-warm-border bg-ivory hover:border-espresso text-[11px] uppercase tracking-[0.2em] text-espresso transition-colors"
                >
                  {t("viewAll")}
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {bestSellers.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="py-16 sm:py-20 bg-ivory">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-3 mb-10">
              <h2 className="font-serif-display text-3xl sm:text-4xl uppercase tracking-[0.14em] text-espresso font-semibold">
                {t("newArrivals")}
              </h2>
              <div>
                <Link
                  href="/shop"
                  className="inline-block px-5 py-2 border border-warm-border bg-alabaster hover:border-espresso text-[11px] uppercase tracking-[0.2em] text-espresso transition-colors"
                >
                  {t("viewAll")}
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {newArrivals.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured / Shop Collection */}
      {featuredProducts.length > 0 && (
        <section className="py-16 sm:py-20 bg-alabaster border-t border-warm-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-3 mb-10">
              <p className="text-[11px] uppercase tracking-[0.22em] text-gold-deep font-semibold">
                Curated Highlights
              </p>
              <h2 className="font-serif-display text-3xl sm:text-4xl uppercase tracking-[0.14em] text-espresso font-semibold">
                Shop Collection
              </h2>
              <div>
                <Link
                  href="/shop"
                  className="inline-block px-5 py-2 border border-warm-border bg-ivory hover:border-espresso text-[11px] uppercase tracking-[0.2em] text-espresso transition-colors"
                >
                  {t("viewAll")}
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.slice(0, 8).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Pure Attars */}
      <section className="py-16 sm:py-20 bg-alabaster border-y border-warm-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-10">
            <h2 className="font-serif-display text-3xl sm:text-4xl uppercase tracking-[0.14em] text-espresso font-semibold">
              {t("pureAttars")}
            </h2>
            <div>
              <Link
                href="/collections/attars"
                className="inline-block px-5 py-2 border border-warm-border bg-ivory hover:border-espresso text-[11px] uppercase tracking-[0.2em] text-espresso transition-colors"
              >
                {t("viewAll")}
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
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-10">
            <h2 className="font-serif-display text-3xl sm:text-4xl uppercase tracking-[0.14em] text-espresso font-semibold">
              {t("oudCollection")}
            </h2>
            <div>
              <Link
                href="/collections/oud"
                className="inline-block px-5 py-2 border border-warm-border bg-alabaster hover:border-espresso text-[11px] uppercase tracking-[0.2em] text-espresso transition-colors"
              >
                {t("viewAll")}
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

      {/* Full-Width Editorial Banner (Customer view only) */}
      {!isAdmin && (
        <section className="relative bg-espresso text-ivory py-20 sm:py-24 overflow-hidden">
          <Image
            src="/images/products/attars/6th.jpg"
            alt="Free sample with every order"
            fill
            quality={95}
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
              Every parcel is packed with care and dispatched via {BRAND.shipping} with{" "}
              {BRAND.paymentMethod}.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-block px-8 py-3 bg-gold text-espresso hover:bg-gold-light text-xs uppercase tracking-[0.2em] font-semibold transition-colors"
              >
                {t("shopAll")}
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Tasbeeh & Empty Bottles */}
      <section className="py-16 sm:py-20 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {tasbeeh.length > 0 && (
            <div>
              <div className="text-center space-y-3 mb-10">
                <h2 className="font-serif-display text-3xl sm:text-4xl uppercase tracking-[0.14em] text-espresso font-semibold">
                  {t("tasbeeh")}
                </h2>
                <div>
                  <Link
                    href="/collections/tasbeeh"
                    className="inline-block px-5 py-2 border border-warm-border bg-alabaster hover:border-espresso text-[11px] uppercase tracking-[0.2em] text-espresso transition-colors"
                  >
                    {t("viewAll")}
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
                  {t("emptyBottles")}
                </h2>
                <div>
                  <Link
                    href="/collections/empty-bottles"
                    className="inline-block px-5 py-2 border border-warm-border bg-alabaster hover:border-espresso text-[11px] uppercase tracking-[0.2em] text-espresso transition-colors"
                  >
                    {t("viewAll")}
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

      {/* Conditional "Find Your Scent" Quiz */}
      <ScentQuiz products={allProducts} />

      {/* About Us & Customer Reviews (Customer view only) */}
      {!isAdmin && (
        <>
          <section className="py-16 sm:py-24 bg-alabaster border-t border-warm-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-5 max-w-xl">
                <p className="text-[11px] uppercase tracking-[0.24em] text-gold-deep">
                  Raiwind, Lahore • Since {BRAND.trustedSince}
                </p>
                <h2 className="font-serif-display text-3xl sm:text-5xl text-espresso font-semibold tracking-wide">
                  {t("aboutTitle")}
                </h2>
                <p className="text-sm sm:text-base text-umber leading-relaxed">
                  Located on {BRAND.address}, {BRAND.name} is a traditional attar and perfume store
                  dedicated to original products at reasonable prices, good packaging, and friendly
                  service. Every order includes complimentary samples and nationwide TCS delivery.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/about"
                    className="inline-block px-7 py-3 border border-espresso text-espresso hover:bg-espresso hover:text-gold-light text-xs uppercase tracking-[0.2em] transition-colors"
                  >
                    {t("readOurStory")}
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-block px-7 py-3 border border-warm-border bg-ivory text-espresso hover:border-gold-deep text-xs uppercase tracking-[0.2em] transition-colors"
                  >
                    {t("findUs")}
                  </Link>
                </div>
              </div>

              <div className="relative h-[380px] sm:h-[440px]">
                <div className="absolute left-0 bottom-0 w-[62%] h-[78%] border border-warm-border shadow-md overflow-hidden bg-sand">
                  <Image
                    src="/images/products/attars/3rd.jpg"
                    alt="Traditional attar bottle"
                    fill
                    loading="eager"
                    quality={95}
                    sizes="(max-width: 1024px) 60vw, 350px"
                    className="object-cover"
                  />
                </div>
                <div className="absolute right-0 top-0 w-[56%] h-[74%] border-4 border-ivory shadow-xl overflow-hidden bg-sand">
                  <Image
                    src="/images/products/oud/oud2.1.jpg"
                    alt="Oud selection at Ali Bhai Attar House"
                    fill
                    loading="eager"
                    quality={95}
                    sizes="(max-width: 1024px) 55vw, 320px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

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
                  {t("whatCustomersSay")}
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
        </>
      )}
    </div>
  );
}
