"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, Search, ShoppingBag, X } from "lucide-react";
import { BRAND, CATEGORIES } from "@/lib/brand";
import { useCart } from "@/components/CartContext";

interface HeaderProps {
  showScentQuiz?: boolean;
}

export function Header({ showScentQuiz = false }: HeaderProps) {
  const { itemCount, openCart } = useCart();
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
      <header className="sticky top-0 z-40 bg-alabaster/95 backdrop-blur-md border-b border-warm-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Search (left) | Centered Logo | Cart & Mobile Menu (right) */}
        <div className="flex items-center justify-between h-20 md:h-24">
          <div className="flex items-center gap-3 w-10 md:w-24 shrink-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="md:hidden p-2 -ml-2 text-espresso hover:text-gold-deep transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link
              href="/shop"
              aria-label="Search & browse shop"
              className="hidden md:inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-espresso hover:text-gold-deep transition-colors"
            >
              <Search className="w-4 h-4" />
              <span>Browse</span>
            </Link>
          </div>

          <Link
            href="/"
            className="flex items-center gap-3 group"
            aria-label={`${BRAND.name} Home`}
          >
            <div className="w-10 h-10 md:w-14 md:h-14 relative shrink-0 overflow-hidden rounded-full border border-gold/40 bg-ivory">
              <Image
                src={BRAND.logoPath}
                alt={BRAND.name}
                fill
                sizes="56px"
                className="object-cover"
                priority
              />
            </div>
            <div className="text-left">
              <span className="block font-serif-display text-base sm:text-2xl tracking-[0.16em] sm:tracking-[0.22em] font-semibold text-espresso group-hover:text-gold-deep transition-colors uppercase whitespace-nowrap">
                {BRAND.shortName}
              </span>
              <span className="block text-[9px] sm:text-[11px] tracking-[0.24em] sm:tracking-[0.34em] text-umber uppercase whitespace-nowrap">
                {BRAND.subtitle}
              </span>
            </div>
          </Link>

          <div className="flex items-center justify-end gap-3 w-10 md:w-24 shrink-0">
            <button
              type="button"
              onClick={openCart}
              aria-label={`Open cart with ${itemCount} items`}
              className="relative inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-espresso hover:text-gold-deep transition-colors p-2 -mr-2"
            >
              <ShoppingBag className="w-5 h-5" />
              <span className="hidden sm:inline">Cart</span>
              {itemCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-espresso text-ivory text-[10px] font-semibold">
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
            Home
          </Link>
          <Link href="/shop" className="hover:text-gold-deep transition-colors py-1">
            Shop All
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
              <span>Collections</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {collectionsOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-56 z-50">
                <div className="bg-alabaster border border-warm-border shadow-lg py-2">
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
              Find Your Scent
            </Link>
          )}
          <Link href="/about" className="hover:text-gold-deep transition-colors py-1">
            About
          </Link>
          <Link href="/contact" className="hover:text-gold-deep transition-colors py-1">
            Contact
          </Link>
        </nav>
      </div>
      </header>

      {/* Mobile Drawer (rendered outside <header> so backdrop-blur doesn't trap fixed positioning) */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="fixed inset-0 bg-espresso/50"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 left-0 w-72 max-w-[85vw] bg-alabaster border-r border-warm-border p-6 flex flex-col justify-between overflow-y-auto overscroll-contain">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-warm-border">
                <span className="font-serif-display text-lg tracking-[0.18em] uppercase font-semibold">
                  {BRAND.name}
                </span>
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
                  Home
                </Link>
                <Link href="/shop" onClick={() => setMobileOpen(false)} className="py-1">
                  Shop All
                </Link>
                <div className="border-t border-warm-border pt-3">
                  <p className="text-[10px] text-umber mb-2">Collections</p>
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
                    Find Your Scent
                  </Link>
                )}
                <Link href="/about" onClick={() => setMobileOpen(false)} className="py-1">
                  About Us
                </Link>
                <Link href="/contact" onClick={() => setMobileOpen(false)} className="py-1">
                  Contact
                </Link>
                <Link href="/faqs" onClick={() => setMobileOpen(false)} className="py-1">
                  FAQs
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
