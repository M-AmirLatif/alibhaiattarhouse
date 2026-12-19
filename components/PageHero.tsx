import Image from "next/image";
import { BackButton } from "@/components/BackButton";
import { PosterFrameOverlay } from "@/components/PosterCornerOrnament";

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
    <section className="relative min-h-[340px] sm:min-h-[380px] lg:min-h-[420px] flex items-center justify-center bg-espresso text-ivory overflow-hidden border-b border-gold/40">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={title}
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-cover object-center opacity-95 brightness-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/85 via-espresso/45 to-espresso/85" />
      </div>

      <PosterFrameOverlay />

      <div className="relative z-20 w-full max-w-5xl mx-auto px-6 sm:px-10 py-10 sm:py-14">
        <div className="mb-4 sm:mb-5">
          <BackButton fallbackHref={backHref} />
        </div>
        <div className="max-w-2xl mx-auto text-center space-y-2.5 sm:space-y-3 flex flex-col items-center">
          {eyebrow && (
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.24em] text-gold-light font-medium drop-shadow">
              {eyebrow}
            </p>
          )}
          {urduSubtitle && (
            <p className="inline-block font-urdu text-xl sm:text-2xl text-gold-light drop-shadow" dir="rtl">
              {urduSubtitle}
            </p>
          )}
          <h1 className="font-serif-display text-3xl sm:text-5xl text-gold-light font-semibold uppercase tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
            {title}
          </h1>
          {description && (
            <p className="text-xs sm:text-base text-ivory/95 leading-relaxed max-w-xl drop-shadow">
              {description}
            </p>
          )}
          <div className="pt-1">
            <span className="inline-block px-3.5 py-1 border border-gold/55 bg-espresso/75 text-[10px] uppercase tracking-[0.16em] text-gold-light font-medium">
              Free Sample On Every Order • TCS Nationwide
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
