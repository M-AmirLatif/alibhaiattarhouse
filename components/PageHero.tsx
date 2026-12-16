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
  attars: "/images/products/attars/attar2.jpg",
  "mens-attars": "/images/products/attars/2nd.jpg",
  "womens-attars": "/images/products/attars/9th.jpg",
  "unisex-attars": "/images/products/attars/4th.jpg",
  "top-selling-ittars": "/images/products/attars/attar1.jpg",
  "branded-perfumes": "/images/products/attars/attar2.jpg",
  "mens-perfumes": "/images/products/attars/attar2.jpg",
  "womens-perfumes": "/images/products/attars/attar3.jpg",
  "unisex-perfumes": "/images/products/attars/attar1.jpg",
  "janan-perfumes": "/images/products/oud/oud4.1.jpg",
  oud: "/images/products/oud/oud1.1.jpg",
  "everyday-oud": "/images/products/oud/oud1.1.jpg",
  "traditional-oud": "/images/products/oud/oud2.1.jpg",
  "premium-oud-oil": "/images/products/oud/oud3.1.jpg",
  tasbeeh: "/images/products/tasbeeh/tasbih1.jpg",
  "empty-bottles": "/images/products/empty-bottles/bottle1.jpg",
};

export function getHeroImageForCategory(slug: string, firstItemImage?: string): string {
  return firstItemImage || CATEGORY_HERO_MAP[slug] || "/images/products/attars/attar1.jpg";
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
    <section className="relative bg-espresso text-ivory overflow-hidden border-b border-gold/30">
      <div className="absolute inset-0">
        <Image
          src={image}
          alt={title}
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-cover object-center opacity-65 brightness-110 contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/92 via-espresso/55 to-espresso/15" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-6">
          <div className="inline-block bg-ivory/95 px-2.5 py-1">
            <BackButton fallbackHref={backHref} />
          </div>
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
