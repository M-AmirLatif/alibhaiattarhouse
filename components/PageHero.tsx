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
    <section className="relative min-h-[250px] sm:min-h-[340px] lg:min-h-[420px] flex items-center bg-espresso text-ivory overflow-hidden border-b border-gold/30">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={title}
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-cover object-[72%_20%] sm:object-[center_18%] opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/50 to-espresso/15 sm:bg-gradient-to-r sm:from-espresso/88 sm:via-espresso/45 sm:to-transparent" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="mb-6">
          <BackButton fallbackHref={backHref} />
        </div>
        <div className="max-w-2xl space-y-3">
          {eyebrow && (
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold-light font-medium">
              {eyebrow}
            </p>
          )}
          {urduSubtitle && (
            <p className="inline-block font-urdu text-xl sm:text-2xl text-gold-light" dir="rtl">
              {urduSubtitle}
            </p>
          )}
          <h1 className="font-serif-display text-3xl sm:text-5xl text-ivory font-semibold uppercase tracking-wide">
            {title}
          </h1>
          {description && (
            <p className="text-sm sm:text-base text-ivory/85 leading-relaxed">{description}</p>
          )}
        </div>
      </div>
    </section>
  );
}
