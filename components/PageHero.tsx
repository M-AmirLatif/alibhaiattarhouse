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
    <section className="relative min-h-[300px] sm:min-h-[360px] lg:min-h-[400px] flex items-end sm:items-center bg-espresso text-ivory overflow-hidden border-b border-gold/40">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={title}
          fill
          priority
          unoptimized
          sizes="100vw"
          className="object-cover object-[70%_center] sm:object-center brightness-110 contrast-105 saturate-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/25 via-55% to-transparent sm:bg-gradient-to-r sm:from-espresso/85 sm:via-espresso/30 sm:via-45% sm:to-transparent" />
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-8 sm:py-12">
        <div className="mb-4">
          <BackButton fallbackHref={backHref} />
        </div>
        <div className="max-w-xl text-left space-y-2 sm:space-y-2.5">
          {eyebrow && (
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-gold-light font-semibold drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
              {eyebrow}
            </p>
          )}
          {urduSubtitle && (
            <p className="inline-block font-urdu text-xl sm:text-2xl text-gold-light drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]" dir="rtl">
              {urduSubtitle}
            </p>
          )}
          <h1 className="font-serif-display text-3xl sm:text-5xl text-gold-light font-semibold uppercase tracking-wide drop-shadow-[0_3px_12px_rgba(0,0,0,0.95)]">
            {title}
          </h1>
          {description && (
            <p className="text-xs sm:text-base text-ivory leading-relaxed max-w-lg drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
              {description}
            </p>
          )}
          <div className="pt-1">
            <span className="inline-block px-3.5 py-1 border border-gold/65 bg-espresso/80 text-[10px] uppercase tracking-[0.16em] text-gold-light font-medium">
              Free Sample On Every Order • TCS Nationwide
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
