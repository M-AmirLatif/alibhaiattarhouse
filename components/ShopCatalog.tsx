"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { CATEGORIES, type CategorySlug } from "@/lib/brand";
import type { Product } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { useLanguage } from "@/components/LanguageContext";

interface ShopCatalogProps {
  products: Product[];
  fixedCategory?: CategorySlug;
}

type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";
type PriceFilter = "all" | "under-1500" | "1500-3000" | "above-3000";

export function ShopCatalog({ products, fixedCategory }: ShopCatalogProps) {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>(fixedCategory || "all");
  const [priceRange, setPriceRange] = useState<PriceFilter>("all");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const shopFilterCategories = CATEGORIES.filter(
    (c) => !["men", "women", "unisex", "oud", "janan-perfumes"].includes(c.slug)
  );

  const filtered = useMemo(() => {
    let list = [...products];

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.urduName && p.urduName.toLowerCase().includes(q)) ||
          (p.description && p.description.toLowerCase().includes(q)) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (!fixedCategory && selectedCategory !== "all") {
      if (selectedCategory === "men" || selectedCategory === "mens-perfumes") {
        list = list.filter((p) => p.audience === "men");
      } else if (selectedCategory === "women" || selectedCategory === "womens-perfumes") {
        list = list.filter((p) => p.audience === "women");
      } else if (selectedCategory === "unisex" || selectedCategory === "unisex-perfumes") {
        list = list.filter((p) => p.audience === "unisex");
      } else if (
        selectedCategory === "everyday-oud" ||
        selectedCategory === "traditional-oud" ||
        selectedCategory === "premium-oud-oil"
      ) {
        list = list.filter(
          (p) =>
            p.category === selectedCategory ||
            (selectedCategory === "traditional-oud" && p.category === "oud")
        );
      } else {
        list = list.filter((p) => p.category === selectedCategory);
      }
    }

    if (priceRange !== "all") {
      list = list.filter((p) => {
        if (p.price === null) return false;
        if (priceRange === "under-1500") return p.price < 1500;
        if (priceRange === "1500-3000") return p.price >= 1500 && p.price <= 3000;
        if (priceRange === "above-3000") return p.price > 3000;
        return true;
      });
    }

    list.sort((a, b) => {
      if (sortBy === "featured") {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return 0;
      }
      if (sortBy === "name-asc") return a.name.localeCompare(b.name);
      const priceA = a.price ?? Number.MAX_SAFE_INTEGER;
      const priceB = b.price ?? Number.MAX_SAFE_INTEGER;
      if (sortBy === "price-asc") return priceA - priceB;
      if (sortBy === "price-desc") {
        return (b.price ?? -1) - (a.price ?? -1);
      }
      return 0;
    });

    return list;
  }, [products, searchQuery, fixedCategory, selectedCategory, priceRange, sortBy]);

  return (
    <div className="space-y-8">
      {/* Search Bar */}
      <div className="relative max-w-xl mx-auto">
        <Search className="w-4 h-4 text-umber absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t("searchPlaceholder")}
          aria-label={t("searchPlaceholder")}
          className="w-full pl-10 pr-10 py-3 bg-alabaster border border-warm-border text-xs sm:text-sm text-espresso placeholder:text-umber/75 focus:outline-none focus:border-gold-deep"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-umber hover:text-espresso p-1"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Filter & Sort Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-warm-border">
        <div className="flex md:flex-wrap items-center gap-2 overflow-x-auto pb-2 md:pb-0">
          {!fixedCategory && (
            <>
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`px-3.5 py-2 text-[11px] sm:text-xs uppercase tracking-[0.14em] border whitespace-nowrap shrink-0 transition-colors ${
                  selectedCategory === "all"
                    ? "bg-espresso text-ivory border-espresso"
                    : "bg-alabaster text-espresso border-warm-border hover:border-gold-deep"
                }`}
              >
                {t("allLabel")}
              </button>
              {shopFilterCategories.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-3.5 py-2 text-[11px] sm:text-xs uppercase tracking-[0.14em] border whitespace-nowrap shrink-0 transition-colors ${
                    selectedCategory === cat.slug
                      ? "bg-espresso text-ivory border-espresso"
                      : "bg-alabaster text-espresso border-warm-border hover:border-gold-deep"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </>
          )}
          {fixedCategory && (
            <p className="text-xs uppercase tracking-[0.16em] text-umber">
              {t("showingLabel")} {filtered.length} {t("itemsLabel")}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 md:flex md:items-center gap-3 w-full md:w-auto shrink-0">
          <label className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 text-xs text-umber w-full md:w-auto">
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.14em] font-medium">
              {t("priceLabel")}
            </span>
            <select
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as PriceFilter)}
              className="w-full md:w-auto bg-alabaster border border-warm-border px-3 py-2 text-xs text-espresso focus:outline-none focus:border-gold-deep"
            >
              <option value="all">{t("allPrices")}</option>
              <option value="under-1500">{t("under1500")}</option>
              <option value="1500-3000">{t("range1500to3000")}</option>
              <option value="above-3000">{t("above3000")}</option>
            </select>
          </label>

          <label className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2 text-xs text-umber w-full md:w-auto">
            <span className="text-[10px] sm:text-xs uppercase tracking-[0.14em] font-medium">
              {t("sortLabel")}
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full md:w-auto bg-alabaster border border-warm-border px-3 py-2 text-xs text-espresso focus:outline-none focus:border-gold-deep"
            >
              <option value="featured">{t("sortFeatured")}</option>
              <option value="price-asc">{t("sortPriceAsc")}</option>
              <option value="price-desc">{t("sortPriceDesc")}</option>
              <option value="name-asc">{t("sortNameAsc")}</option>
            </select>
          </label>
        </div>
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center bg-alabaster border border-warm-border p-8 space-y-2">
          <p className="font-serif-display text-2xl text-espresso">{t("noItemsFound")}</p>
          <p className="text-xs text-umber">{t("noItemsHint")}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
