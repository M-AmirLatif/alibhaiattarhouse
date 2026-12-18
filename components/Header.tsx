"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Globe, Menu, Search, ShoppingBag, X } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { useCart } from "@/components/CartContext";
import { useLanguage } from "@/components/LanguageContext";
import { useAdminMode } from "@/components/AdminModeContext";

interface HeaderProps {
  showScentQuiz?: boolean;
}

interface NavItem {
  slug: string;
  name: string;
  urduName: string;
}

interface NavSection {
  titleEn: string;
  titleUr: string;
  items: NavItem[];
}

interface NavGroup {
  key: string;
  labelEn: string;
  labelUr: string;
  sections?: NavSection[];
  items?: NavItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    key: "fragrances",
    labelEn: "Fragrances",
    labelUr: "خوشبوئیں",
    sections: [
      {
        titleEn: "Attars / Ittar",
        titleUr: "عطر",
        items: [
          { slug: "attars", name: "All Pure Attars", urduName: "خالص عطر" },
          { slug: "mens-attars", name: "Men's Attars", urduName: "مردانہ عطر" },
          { slug: "womens-attars", name: "Women's Attars", urduName: "زنانہ عطر" },
          { slug: "unisex-attars", name: "Unisex Attars", urduName: "یونیسیکس عطر" },
          { slug: "top-selling-ittars", name: "Top Selling Ittars", urduName: "ٹاپ سیلنگ عطر" },
        ],
      },
      {
        titleEn: "Branded Perfumes",
        titleUr: "برانڈڈ پرفیومز",
        items: [
          { slug: "branded-perfumes", name: "All Branded Perfumes", urduName: "تمام برانڈڈ پرفیومز" },
          { slug: "mens-perfumes", name: "Men's Perfumes", urduName: "مردانہ پرفیومز" },
          { slug: "womens-perfumes", name: "Women's Perfumes", urduName: "زنانہ پرفیومز" },
          { slug: "unisex-perfumes", name: "Unisex Perfumes", urduName: "یونیسیکس پرفیومز" },
          { slug: "janan-perfumes", name: "Janan Perfumes", urduName: "جانان پرفیومز" },
        ],
      },
    ],
  },
  {
    key: "oud",
    labelEn: "Oud",
    labelUr: "عود",
    items: [
      { slug: "oud", name: "All Oud", urduName: "عود" },
      { slug: "everyday-oud", name: "Everyday Oud", urduName: "روزمرہ عود" },
      { slug: "traditional-oud", name: "Traditional Oud", urduName: "روایتی عود" },
      { slug: "premium-oud-oil", name: "Premium Oud Oil", urduName: "پریمیم عود آئل" },
    ],
  },
  {
    key: "accessories",
    labelEn: "Accessories",
    labelUr: "لوازمات",
    items: [
      { slug: "tasbeeh", name: "Tasbeeh", urduName: "تسبیح" },
      { slug: "empty-bottles", name: "Empty Bottles", urduName: "خالی بوتلیں" },
    ],
  },
];

export function Header({ showScentQuiz = false }: HeaderProps) {
  const { itemCount, openCart } = useCart();
  const { lang, toggleLang, t } = useLanguage();
  const { isAdmin, isAdminRoute } = useAdminMode();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDesktopGroup, setOpenDesktopGroup] = useState<string | null>(null);
  const [openDesktopSection, setOpenDesktopSection] = useState<string | null>(null);
  const [openMobileGroups, setOpenMobileGroups] = useState<string[]>([]);
  const [openMobileSections, setOpenMobileSections] = useState<string[]>([]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [mobileOpen]);

  if (isAdminRoute) {
    return (
      <header className="sticky top-0 z-40 bg-espresso text-ivory border-b border-gold/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <Link href="/admin" className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 relative shrink-0 overflow-hidden rounded-md bg-ivory/95 p-0.5">
              <Image
                src={BRAND.logoPath}
                alt={BRAND.name}
                fill
                sizes="48px"
                quality={100}
                className="object-contain"
              />
            </div>
            <div className="min-w-0">
              <span className="block font-serif-display text-xs sm:text-base tracking-[0.1em] sm:tracking-[0.16em] uppercase font-semibold text-gold-light truncate">
                {BRAND.shortName} — Admin
              </span>
            </div>
          </Link>
          <Link
            href="/"
            className="shrink-0 whitespace-nowrap px-3 sm:px-3.5 py-1.5 border border-gold/60 text-gold-light hover:bg-gold hover:text-espresso text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.16em] font-semibold transition-colors"
          >
            View Storefront
          </Link>
        </div>
      </header>
    );
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur-md border-b border-warm-border">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          {/* Top Row: Hamburger/Browse (left) | Centered Bilingual Logo | Language + Cart (right) */}
          <div className="flex items-center justify-between gap-1.5 sm:gap-2 h-16 sm:h-20 md:h-24">
            <div className="flex items-center gap-2 sm:gap-3 md:w-44 shrink-0">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
                className="md:hidden p-1 -ml-1 text-espresso hover:text-gold-deep transition-colors"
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
              className="flex items-center gap-1.5 sm:gap-3 group min-w-0"
              aria-label={`${BRAND.name} Home`}
            >
              <div className="w-9 h-9 sm:w-14 sm:h-14 md:w-16 md:h-16 relative shrink-0">
                <Image
                  src={BRAND.logoPath}
                  alt={`${BRAND.name} ${BRAND.urduName}`}
                  fill
                  sizes="(max-width: 640px) 36px, (max-width: 768px) 56px, 64px"
                  quality={100}
                  className="object-contain"
                  priority
                />
              </div>
              <div className="text-left min-w-0">
                <span className="block font-serif-display text-[11px] sm:text-lg md:text-2xl tracking-[0.03em] sm:tracking-[0.18em] font-semibold text-espresso group-hover:text-gold-deep transition-colors uppercase whitespace-nowrap">
                  {BRAND.shortName} {BRAND.subtitle}
                </span>
                <span
                  className="inline-block font-urdu text-[11px] sm:text-sm text-gold-deep leading-tight"
                  dir="rtl"
                >
                  {BRAND.urduName}
                </span>
              </div>
            </Link>

            <div className="flex items-center justify-end gap-1 sm:gap-3 md:w-44 shrink-0">
              <button
                type="button"
                onClick={toggleLang}
                aria-label="Switch language between English and Urdu"
                className="md:hidden inline-flex items-center gap-1 px-1.5 py-1 border border-warm-border bg-alabaster text-[10px] font-semibold text-espresso"
              >
                <span>{lang === "en" ? "اردو" : "EN"}</span>
              </button>
              {!isAdmin && (
                <button
                  type="button"
                  onClick={openCart}
                  aria-label={`Open cart with ${itemCount} items`}
                  className="relative inline-flex items-center gap-1 sm:gap-2 text-xs uppercase tracking-[0.14em] text-espresso hover:text-gold-deep transition-colors p-1 sm:p-2 -mr-1 sm:-mr-2"
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span className="hidden sm:inline">{t("cart")}</span>
                  {itemCount > 0 && (
                    <span className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-espresso text-gold-light text-[10px] font-semibold">
                      {itemCount}
                    </span>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Desktop Centered Uppercase Navigation with Separate Category Dropdowns */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center justify-center gap-7 lg:gap-8 pb-3.5 text-xs uppercase tracking-[0.16em] text-espresso"
          >
            <Link href="/" className="hover:text-gold-deep transition-colors py-1">
              {t("home")}
            </Link>
            <Link href="/shop" className="hover:text-gold-deep transition-colors py-1">
              {t("shopAll")}
            </Link>

            {NAV_GROUPS.map((group) => {
              const isOpen = openDesktopGroup === group.key;
              return (
                <div
                  key={group.key}
                  className="relative"
                  onMouseEnter={() => {
                    setOpenDesktopGroup(group.key);
                  }}
                  onMouseLeave={() => {
                    setOpenDesktopGroup(null);
                    setOpenDesktopSection(null);
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setOpenDesktopGroup(isOpen ? null : group.key);
                      if (isOpen) setOpenDesktopSection(null);
                    }}
                    aria-expanded={isOpen}
                    className="inline-flex items-center gap-1 hover:text-gold-deep transition-colors py-1 uppercase"
                  >
                    <span>{lang === "ur" ? group.labelUr : group.labelEn}</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  {isOpen && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-64 z-50">
                      <div className="bg-ivory border border-warm-border shadow-xl py-2 max-h-[75vh] overflow-y-auto overscroll-contain">
                        {group.sections ? (
                          group.sections.map((sec, sIdx) => {
                            const secOpen = openDesktopSection === sec.titleEn;
                            return (
                              <div
                                key={sec.titleEn}
                                className={sIdx > 0 ? "border-t border-warm-border" : ""}
                              >
                                <button
                                  type="button"
                                  onClick={() =>
                                    setOpenDesktopSection(secOpen ? null : sec.titleEn)
                                  }
                                  aria-expanded={secOpen}
                                  className="w-full flex items-center justify-between px-4 py-2.5 text-[11px] tracking-[0.16em] text-espresso hover:bg-sand hover:text-gold-deep font-semibold uppercase transition-colors"
                                >
                                  <span className="flex items-center gap-2">
                                    <span>{sec.titleEn}</span>
                                    <ChevronDown
                                      className={`w-3.5 h-3.5 text-gold-deep transition-transform ${secOpen ? "rotate-180" : ""}`}
                                    />
                                  </span>
                                  <span className="font-urdu text-xs normal-case text-gold-deep" dir="rtl">
                                    {sec.titleUr}
                                  </span>
                                </button>
                                {secOpen && (
                                  <div className="bg-alabaster/70 border-t border-warm-border/60 py-1">
                                    {sec.items.map((item) => (
                                      <Link
                                        key={item.slug}
                                        href={`/collections/${item.slug}`}
                                        onClick={() => {
                                          setOpenDesktopGroup(null);
                                          setOpenDesktopSection(null);
                                        }}
                                        className="flex items-center justify-between pl-6 pr-4 py-2 text-[11px] tracking-[0.13em] text-espresso hover:bg-sand hover:text-gold-deep transition-colors"
                                      >
                                        <span>{item.name}</span>
                                        <span className="font-urdu text-xs text-umber" dir="rtl">
                                          {item.urduName}
                                        </span>
                                      </Link>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })
                        ) : (
                          (group.items || []).map((item) => (
                            <Link
                              key={item.slug}
                              href={`/collections/${item.slug}`}
                              onClick={() => setOpenDesktopGroup(null)}
                              className="flex items-center justify-between px-4 py-2.5 text-[11px] tracking-[0.14em] text-espresso hover:bg-sand hover:text-gold-deep transition-colors"
                            >
                              <span>{item.name}</span>
                              <span className="font-urdu text-xs text-umber" dir="rtl">
                                {item.urduName}
                              </span>
                            </Link>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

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

      {/* Mobile Drawer with Collapsible Category Dropdowns */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className="fixed inset-0 bg-espresso/60"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 left-0 w-72 max-w-[85vw] bg-ivory border-r border-warm-border p-6 flex flex-col justify-between overflow-y-auto overscroll-contain">
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-warm-border">
                <div className="text-left min-w-0">
                  <span className="block font-serif-display text-sm tracking-[0.12em] uppercase font-semibold whitespace-nowrap">
                    {BRAND.name}
                  </span>
                  <span className="inline-block font-urdu text-xs text-gold-deep mt-0.5" dir="rtl">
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

              <div className="mt-5 flex flex-col gap-3 text-xs uppercase tracking-[0.16em]">
                <Link href="/" onClick={() => setMobileOpen(false)} className="py-1.5">
                  {t("home")}
                </Link>
                <Link href="/shop" onClick={() => setMobileOpen(false)} className="py-1.5">
                  {t("shopAll")}
                </Link>

                {NAV_GROUPS.map((group) => {
                  const isOpen = openMobileGroups.includes(group.key);
                  return (
                    <div key={group.key} className="border-t border-warm-border pt-2.5">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenMobileGroups((prev) =>
                            prev.includes(group.key)
                              ? prev.filter((k) => k !== group.key)
                              : [...prev, group.key]
                          )
                        }
                        className="w-full flex items-center justify-between py-1.5 text-left uppercase tracking-[0.16em] font-semibold text-espresso"
                      >
                        <span>{lang === "ur" ? group.labelUr : group.labelEn}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                      {isOpen && (
                        <div className="mt-1.5 flex flex-col gap-2 pl-3 pb-1">
                          {group.sections ? (
                            group.sections.map((sec, sIdx) => {
                              const secOpen = openMobileSections.includes(sec.titleEn);
                              return (
                                <div
                                  key={sec.titleEn}
                                  className={sIdx > 0 ? "pt-2 border-t border-warm-border/70" : ""}
                                >
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setOpenMobileSections((prev) =>
                                        prev.includes(sec.titleEn)
                                          ? prev.filter((k) => k !== sec.titleEn)
                                          : [...prev, sec.titleEn]
                                      )
                                    }
                                    className="w-full flex items-center justify-between py-1.5 text-[11px] tracking-[0.14em] text-gold-deep font-semibold uppercase"
                                  >
                                    <span className="flex items-center gap-1.5">
                                      <span>{sec.titleEn}</span>
                                      <ChevronDown
                                        className={`w-3.5 h-3.5 transition-transform ${secOpen ? "rotate-180" : ""}`}
                                      />
                                    </span>
                                    <span className="font-urdu text-xs normal-case" dir="rtl">
                                      {sec.titleUr}
                                    </span>
                                  </button>
                                  {secOpen && (
                                    <div className="flex flex-col gap-1.5 pl-3 pt-1">
                                      {sec.items.map((item) => (
                                        <Link
                                          key={item.slug}
                                          href={`/collections/${item.slug}`}
                                          onClick={() => setMobileOpen(false)}
                                          className="flex items-center justify-between py-1 text-[11px] text-umber hover:text-espresso"
                                        >
                                          <span>{item.name}</span>
                                          <span className="font-urdu text-xs" dir="rtl">
                                            {item.urduName}
                                          </span>
                                        </Link>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              );
                            })
                          ) : (
                            (group.items || []).map((item) => (
                              <Link
                                key={item.slug}
                                href={`/collections/${item.slug}`}
                                onClick={() => setMobileOpen(false)}
                                className="flex items-center justify-between py-1 text-[11px] text-umber hover:text-espresso"
                              >
                                <span>{item.name}</span>
                                <span className="font-urdu text-xs" dir="rtl">
                                  {item.urduName}
                                </span>
                              </Link>
                            ))
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}

                <div className="border-t border-warm-border pt-3 flex flex-col gap-3">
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
            </div>

            <div className="pt-6 border-t border-warm-border text-xs text-umber space-y-1 mt-6">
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
