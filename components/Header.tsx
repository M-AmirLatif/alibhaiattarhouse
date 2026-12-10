"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Globe, Menu, Search, ShoppingBag, X } from "lucide-react";
import { BRAND, CATEGORIES } from "@/lib/brand";
import { useCart } from "@/components/CartContext";
import { useLanguage } from "@/components/LanguageContext";

interface HeaderProps {
  showScentQuiz?: boolean;
}

export function Header({ showScentQuiz = false }: HeaderProps) {
  const { itemCount, openCart } = useCart();
  const { lang, toggleLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collectionsOpen, setCollectionsOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-md border-b border-warm-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Row: Hamburger/Browse (left) | Centered Bilingual Logo | Language + Cart (right) */}
          <div className="flex items-center justify-between gap-2 h-16 sm:h-20 md:h-24">
            <div className="flex items-center gap-2 sm:gap-3 md:w-44 shrink-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="md:hidden p-1.5 -ml-1.5 text-espresso hover:text-gold-deep transition-colors"
              >
                <Menu className="w-5 h-5" />
              </button>
              <Link
                href="/shop"
                aria-label="Search & browse shop"
                className="hidden md:inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-espresso hover:text-gold-deep transition-colors"
              >
                <Search className="w-4 h-4" />
                <span>{t("browse")}</span>
              </Link>
              <button
                type="button"
                onClick={toggleLang}
                aria-label="Switch language between English and Urdu"
                className="hidden md:inline-flex items-center gap-1 px-2.5 py-1 border border-warm-border hover:border-gold bg-alabaster text-[11px] font-semibold text-espresso transition-colors"
              >
                <Globe className="w-3 h-3 text-gold-deep" />
                <span>{lang === "en" ? "اردو" : "EN"}</span>
              </button>
            </div>

            <Link
              href="/"
              className="flex items-center gap-2 sm:gap-3 group min-w-0"
              aria-label={`${BRAND.name} Home`}
            >
              <div className="w-9 h-9 sm:w-11 sm:h-11 md:w-14 md:h-14 relative shrink-0 overflow-hidden rounded-full border border-gold/60 bg-ivory">
                <Image
                  src={BRAND.logoPath}
                  alt={`${BRAND.name} ${BRAND.urduName}`}
                  fill
                  sizes="56px"
                  className="object-cover"
                  priority
                />
              </div>
              <div className="text-left min-w-0">
                <span className="block font-serif-display text-xs sm:text-lg md:text-2xl tracking-[0.1em] sm:tracking-[0.18em] font-semibold text-espresso group-hover:text-gold-deep transition-colors uppercase truncate">
                  {BRAND.shortName} {BRAND.subtitle}
                </span>
                <span
                  className="block font-urdu text-[11px] sm:text-sm text-gold-deep leading-tight truncate"
                  dir="rtl"
                >
                  {BRAND.urduName}
                </span>
              </div>
            </Link>

            <div className="flex items-center justify-end gap-1.5 sm:gap-3 md:w-44 shrink-0">
              <button
                type="button"
                onClick={toggleLang}
                aria-label="Switch language between English and Urdu"
                className="md:hidden inline-flex items-center gap-1 px-2 py-1 border border-warm-border bg-alabaster text-[10px] font-semibold text-espresso"
              >
                <span>{lang === "en" ? "اردو" : "EN"}</span>
              </button>
              <button
                type="button"
                onClick={openCart}
                aria-label={`Open cart with ${itemCount} items`}
                className="relative inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-espresso hover:text-gold-deep transition-colors p-1.5 sm:p-2 -mr-1.5 sm:-mr-2"
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="hidden sm:inline">{t("cart")}</span>
                {itemCount > 0 && (
                  <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-espresso text-gold-light text-[10px] font-semibold">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Desktop Centered Uppercase Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center justify-center gap-8 pb-3.5 text-xs uppercase tracking-[0.18em] text-espresso"
          >
            <Link href="/" className="hover:text-gold-deep transition-colors py-1">
              {t("home")}
            </Link>
            <Link href="/shop" className="hover:text-gold-deep transition-colors py-1">
              {t("shopAll")}
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setCollectionsOpen(true)}
              onMouseLeave={() => setCollectionsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setCollectionsOpen((v) => !v)}
                aria-expanded={collectionsOpen}
                className="inline-flex items-center gap-1 hover:text-gold-deep transition-colors py-1 uppercase"
              >
                <span>{t("collections")}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              {collectionsOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-60 z-50">
                  <div className="bg-ivory border border-warm-border shadow-xl py-2">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/collections/${cat.slug}`}
                        onClick={() => setCollectionsOpen(false)}
                        className="flex items-center justify-between px-4 py-2.5 text-[11px] tracking-[0.14em] text-espresso hover:bg-sand hover:text-gold-deep transition-colors"
                      >
                        <span>{cat.name}</span>
                        <span className="font-urdu text-xs text-umber" dir="rtl">
                          {cat.urduName}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {showScentQuiz && (
              <Link href="/#find-your-scent" className="hover:text-gold-deep transition-colors py-1">
                {t("findYourScent")}
              </Link>
            )}
            <Link href="/about" className="hover:text-gold-deep transition-colors py-1">
              {t("about")}
            </Link>
            <Link href="/contact" className="hover:text-gold-deep transition-colors py-1">
              {t("contact")}
            </Link>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="fixed inset-0 bg-espresso/60"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 left-0 w-72 max-w-[85vw] bg-ivory border-r border-warm-border p-6 flex flex-col justify-between overflow-y-auto overscroll-contain">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-warm-border">
                <div>
                  <span className="block font-serif-display text-base tracking-[0.16em] uppercase font-semibold">
                    {BRAND.name}
                  </span>
                  <span className="block font-urdu text-xs text-gold-deep" dir="rtl">
                    {BRAND.urduName}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-1 text-espresso"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-6 flex flex-col gap-4 text-xs uppercase tracking-[0.16em]">
                <Link href="/" onClick={() => setMobileOpen(false)} className="py-1">
                  {t("home")}
                </Link>
                <Link href="/shop" onClick={() => setMobileOpen(false)} className="py-1">
                  {t("shopAll")}
                </Link>
                <div className="border-t border-warm-border pt-3">
                  <p className="text-[10px] text-umber mb-2">{t("collections")}</p>
                  <div className="flex flex-col gap-2.5 pl-2">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/collections/${cat.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between py-1"
                      >
                        <span>{cat.name}</span>
                        <span className="font-urdu text-xs text-umber" dir="rtl">
                          {cat.urduName}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
                {showScentQuiz && (
                  <Link
                    href="/#find-your-scent"
                    onClick={() => setMobileOpen(false)}
                    className="py-1"
                  >
                    {t("findYourScent")}
                  </Link>
                )}
                <Link href="/about" onClick={() => setMobileOpen(false)} className="py-1">
                  {t("about")}
                </Link>
                <Link href="/contact" onClick={() => setMobileOpen(false)} className="py-1">
                  {t("contact")}
                </Link>
                <Link href="/faqs" onClick={() => setMobileOpen(false)} className="py-1">
                  {t("faqs")}
                </Link>
              </div>
            </div>
            <div className="pt-6 border-t border-warm-border text-xs text-umber space-y-1">
              <p>{BRAND.fullAddress}</p>
              <p>{BRAND.phoneDisplay}</p>
              <p>{BRAND.hours}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
