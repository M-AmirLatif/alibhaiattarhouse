import Image from "next/image";
import { BackButton } from "@/components/BackButton";

interface PageHeroProps {
  title: string;
  eyebrow?: string;
  urduSubtitle?: string;
  description?: string;
  image: string;
  backHref?: string;
}

const CATEGORY_HERO_MAP: Record<string, string> = {
  attars: "/images/banners/attars-heritage.jpg",
  "mens-attars": "/images/banners/mens-attars.jpg",
  "womens-attars": "/images/banners/womens-attars.jpg",
  "unisex-attars": "/images/banners/attars-heritage.jpg",
  "top-selling-ittars": "/images/banners/home-hero.jpg",
  "branded-perfumes": "/images/banners/branded-perfumes.jpg",
  "mens-perfumes": "/images/banners/branded-perfumes.jpg",
  "womens-perfumes": "/images/banners/womens-perfumes.jpg",
  "unisex-perfumes": "/images/banners/branded-perfumes.jpg",
  "janan-perfumes": "/images/banners/branded-perfumes.jpg",
  oud: "/images/banners/oud-heritage.jpg",
  "everyday-oud": "/images/banners/oud-heritage.jpg",
  "traditional-oud": "/images/banners/oud-heritage.jpg",
  "premium-oud-oil": "/images/banners/oud-heritage.jpg",
  tasbeeh: "/images/banners/accessories.jpg",
  "empty-bottles": "/images/banners/accessories.jpg",
};

export function getHeroImageForCategory(slug: string, _firstItemImage?: string): string {
  return CATEGORY_HERO_MAP[slug] || "/images/banners/boutique-shop.jpg";
}

export function PageHero({
  title,
  eyebrow,
  urduSubtitle,
  description,
  image,
  backHref = "/",
}: PageHeroProps) {
  return (
    <section className="bg-espresso text-ivory overflow-hidden border-b border-gold/40">
      {/* Integrated Poster Header Info (above product visual — never covering bottles) */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-5 sm:pt-7 pb-5 sm:pb-6">
        <div className="mb-3">
          <BackButton fallbackHref={backHref} />
        </div>
        <div className="max-w-2xl mx-auto text-center space-y-2 flex flex-col items-center">
          {eyebrow && (
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-gold-light font-semibold">
              {eyebrow}
            </p>
          )}
          {urduSubtitle && (
            <p className="inline-block font-urdu text-xl sm:text-2xl text-gold-light" dir="rtl">
              {urduSubtitle}
            </p>
          )}
          <h1 className="font-serif-display text-3xl sm:text-5xl text-gold-light font-semibold uppercase tracking-wide">
            {title}
          </h1>
          {description && (
            <p className="text-xs sm:text-base text-ivory/90 leading-relaxed max-w-xl">
              {description}
            </p>
          )}
          <div className="pt-1">
            <span className="inline-block px-3.5 py-1 border border-gold/65 bg-espresso text-[10px] uppercase tracking-[0.16em] text-gold-light font-medium">
              Free Sample On Every Order • TCS Nationwide
            </span>
          </div>
        </div>
      </div>

      {/* Full-Lighted Full-HD Poster Visual */}
      <div className="relative w-full max-w-6xl mx-auto aspect-[16/9] sm:aspect-[21/9] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          priority
          unoptimized
          sizes="(max-width: 1280px) 100vw, 1152px"
          className="object-cover object-center brightness-110 contrast-105 saturate-110"
        />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-espresso to-transparent" />
      </div>
    </section>
  );
}
