"use client";

import Link from "next/link";
import Image from "next/image";
import { BRAND, CATEGORIES } from "@/lib/brand";
import { useLanguage } from "@/components/LanguageContext";
import { useAdminMode } from "@/components/AdminModeContext";

export function Footer() {
  const { t } = useLanguage();
  const { isAdminRoute } = useAdminMode();
  if (isAdminRoute) return null;

  return (
    <footer className="bg-espresso text-ivory border-t border-gold/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Column with Urdu + English */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-14 h-14 rounded-md overflow-hidden bg-ivory/95 p-1 shrink-0">
                <Image
                  src={BRAND.logoPath}
                  alt={BRAND.name}
                  fill
                  sizes="56px"
                  quality={100}
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-serif-display text-base tracking-[0.16em] uppercase font-semibold">
                  {BRAND.shortName} {BRAND.subtitle}
                </p>
                <p className="font-urdu text-sm text-gold-light leading-tight" dir="rtl">
                  {BRAND.urduName}
                </p>
              </div>
            </div>
            <p className="text-xs text-ivory/80 leading-relaxed">
              {BRAND.tagline}. Trusted by customers since {BRAND.trustedSince}.
            </p>
            <div className="text-xs text-ivory/75 space-y-1.5 pt-1">
              <p>
                <span className="text-gold-light">Address:</span> {BRAND.fullAddress}
              </p>
              <p>
                <span className="text-gold-light">WhatsApp / Call:</span>{" "}
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-light underline underline-offset-4"
                >
                  {BRAND.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="text-gold-light">Hours:</span> {BRAND.hours}
              </p>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-gold-light font-semibold mb-4">
              {t("collections")}
            </h3>
            <ul className="space-y-2.5 text-xs text-ivory/80">
              <li>
                <Link href="/shop" className="hover:text-gold-light transition-colors">
                  {t("shopAll")}
                </Link>
              </li>
              {CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/collections/${cat.slug}`}
                    className="hover:text-gold-light transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-gold-light font-semibold mb-4">
              {t("customerCare")}
            </h3>
            <ul className="space-y-2.5 text-xs text-ivory/80">
              <li>
                <Link href="/delivery-returns" className="hover:text-gold-light transition-colors">
                  {t("deliveryReturns")}
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-gold-light transition-colors">
                  {t("faqs")}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-light transition-colors">
                  {t("contact")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold-light transition-colors">
                  {t("about")}
                </Link>
              </li>
              <li>
                <Link href="/privacy-terms" className="hover:text-gold-light transition-colors">
                  {t("privacyTerms")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Order via WhatsApp */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-gold-light font-semibold mb-4">
              {t("orderUpdates")}
            </h3>
            <p className="text-xs text-ivory/80 leading-relaxed mb-4">
              {BRAND.freeSampleHighlight}. {BRAND.shipping} • {BRAND.paymentMethod}.
            </p>
            <a
              href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                "Assalam-o-Alaikum, I would like to place an order from Ali Bhai Attar House."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full px-4 py-2.5 border border-gold text-gold-light hover:bg-gold hover:text-espresso text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
            >
              {t("messageWhatsapp")}
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 pb-12 sm:pb-2 sm:pr-32 border-t border-ivory/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-ivory/65">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 border border-gold/50 text-gold-light uppercase tracking-wider text-[10px]">
              Advance Payment Only
            </span>
            <span className="px-2.5 py-1 border border-ivory/25 text-ivory/85 uppercase tracking-wider text-[10px]">
              TCS Nationwide
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
