import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/lib/brand";
import { BackButton } from "@/components/BackButton";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${BRAND.name} in Raiwind, Lahore — pure attars, oud, good packaging, and free samples with every order since ${BRAND.trustedSince}.`,
};

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-14">
      <div>
        <BackButton fallbackHref="/" />
      </div>
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold-deep">
          Trusted Since {BRAND.trustedSince}
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl text-espresso font-semibold uppercase tracking-wide">
          About {BRAND.name}
        </h1>
        <p className="text-sm sm:text-base text-umber leading-relaxed">
          A traditional attar and perfume house on {BRAND.address}, built on honest pricing,
          original fragrances, and attentive customer care.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative h-[380px] sm:h-[440px]">
          <div className="absolute left-0 bottom-0 w-[62%] h-[78%] border border-warm-border shadow-md overflow-hidden bg-sand">
            <Image
              src="/images/products/attars/attar1.jpg"
              alt="Pure attar bottle"
              fill
              sizes="(max-width: 1024px) 60vw, 350px"
              className="object-cover"
            />
          </div>
          <div className="absolute right-0 top-0 w-[56%] h-[74%] border-4 border-ivory shadow-xl overflow-hidden bg-sand">
            <Image
              src="/images/products/oud/oud3.1.jpg"
              alt="Oud collection"
              fill
              sizes="(max-width: 1024px) 55vw, 320px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="space-y-5 bg-alabaster border border-warm-border p-8 sm:p-10">
          <h2 className="font-serif-display text-3xl text-espresso font-semibold">
            Our Promise
          </h2>
          <ul className="space-y-3 text-sm text-umber leading-relaxed list-disc pl-5">
            <li>Original products at reasonable prices</li>
            <li>Free samples included with every order</li>
            <li>Careful, secure packaging for safe nationwide transit</li>
            <li>Friendly owner guidance to help you choose</li>
            <li>Nationwide TCS shipping with Cash on Delivery</li>
          </ul>
          <div className="pt-3">
            <Link
              href="/shop"
              className="inline-block px-7 py-3 bg-espresso text-ivory hover:bg-gold-deep text-xs uppercase tracking-[0.2em] transition-colors"
            >
              Explore Our Collection
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
