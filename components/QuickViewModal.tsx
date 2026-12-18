"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, ShoppingBag, Gift, ArrowLeft, Edit3 } from "lucide-react";
import { useCart } from "@/components/CartContext";
import { useAdminMode } from "@/components/AdminModeContext";
import {
  formatPKR,
  formatScentFamilyLabels,
  getDiscountPercent,
  parseFragranceDescription,
} from "@/lib/products";
import { BRAND } from "@/lib/brand";
import { ProductCornerLogo } from "@/components/ProductCornerLogo";

export function QuickViewModal() {
  const { quickViewProduct, closeQuickView, addItem } = useCart();
  const { isAdmin } = useAdminMode();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);

  useEffect(() => {
    setSelectedImage(0);
    setSelectedSizeIdx(0);
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const hasSizes = quickViewProduct.sizes && quickViewProduct.sizes.length > 0;
  const activeSize = hasSizes ? quickViewProduct.sizes[selectedSizeIdx] : null;
  const displayPrice = activeSize
    ? activeSize.price > 0
      ? activeSize.price
      : null
    : quickViewProduct.price;
  const displayOldPrice = activeSize ? (activeSize.oldPrice ?? null) : quickViewProduct.oldPrice;
  const discount = getDiscountPercent(displayPrice, displayOldPrice);
  const currentImg = quickViewProduct.images[selectedImage] || quickViewProduct.images[0] || BRAND.logoPath;

  const handleAdd = () => {
    addItem({
      productId: quickViewProduct.id,
      slug: quickViewProduct.slug,
      name: quickViewProduct.name,
      urduName: quickViewProduct.urduName,
      image: quickViewProduct.images[0] || BRAND.logoPath,
      sizeLabel: activeSize?.label,
      price: displayPrice,
    });
    closeQuickView();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-espresso/60 backdrop-blur-xs"
        onClick={closeQuickView}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={quickViewProduct.name}
        className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto overscroll-contain bg-alabaster border border-warm-border shadow-2xl flex flex-col"
      >
        <div className="sticky top-0 z-20 flex items-center justify-between px-4 py-2.5 bg-ivory/95 backdrop-blur-sm border-b border-warm-border">
          <button
            type="button"
            onClick={closeQuickView}
            aria-label="Go back"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-alabaster text-espresso hover:text-gold-deep border border-warm-border text-[11px] uppercase tracking-[0.14em] font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={closeQuickView}
            aria-label="Close quick view"
            className="p-2 bg-alabaster text-espresso hover:text-gold-deep border border-warm-border"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2">

        {/* Image Gallery */}
        <div className="bg-sand p-4 flex flex-col gap-3">
          <div className="relative aspect-[3/4] w-full overflow-hidden border border-warm-border bg-ivory">
            <Image
              src={currentImg}
              alt={quickViewProduct.name}
              fill
              quality={95}
              sizes="(max-width: 768px) 95vw, 600px"
              className="object-cover"
            />
            <ProductCornerLogo size="lg" />
          </div>
          {quickViewProduct.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {quickViewProduct.images.map((img, idx) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setSelectedImage(idx)}
                  className={`relative w-14 h-16 shrink-0 border overflow-hidden ${
                    idx === selectedImage ? "border-espresso ring-1 ring-gold" : "border-warm-border"
                  }`}
                >
                  <Image src={img} alt="" fill sizes="56px" className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-gold-deep">
              {quickViewProduct.category.replace("-", " ")}
            </p>
            <h2 className="font-serif-display text-2xl sm:text-3xl text-espresso font-semibold">
              {quickViewProduct.name}
            </h2>
            {quickViewProduct.urduName && (
              <p className="font-urdu text-lg text-umber" dir="rtl">
                {quickViewProduct.urduName}
              </p>
            )}

            <div className="flex items-center gap-2.5 text-base pt-1">
              {displayOldPrice !== null && (
                <span className="line-through text-umber/65 text-sm">
                  {formatPKR(displayOldPrice)}
                </span>
              )}
              <span className="font-semibold text-espresso">{formatPKR(displayPrice)}</span>
              {discount !== null && (
                <span className="text-xs bg-sale text-ivory px-2 py-0.5 uppercase tracking-wider">
                  Save {discount}%
                </span>
              )}
            </div>

            {(() => {
              const scentLabels = formatScentFamilyLabels(quickViewProduct.scentFamily);
              const parsed = parseFragranceDescription(quickViewProduct.description);
              const hasNotes =
                parsed.topNotes || parsed.middleNotes || parsed.baseNotes || parsed.bestFor;
              return (
                <div className="space-y-2.5 pt-1">
                  {scentLabels.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {scentLabels.map((label) => (
                        <span
                          key={label}
                          className="text-[10px] uppercase tracking-[0.12em] px-2 py-0.5 bg-ivory border border-gold/40 text-gold-deep font-medium"
                        >
                          {label}
                        </span>
                      ))}
                    </div>
                  )}

                  {parsed.story && (
                    <p
                      className="text-sm text-umber leading-relaxed whitespace-pre-line max-h-28 overflow-y-auto"
                      dir="auto"
                    >
                      {parsed.story}
                    </p>
                  )}

                  {hasNotes && (
                    <div className="border border-warm-border bg-ivory p-3 space-y-1.5 text-xs">
                      {parsed.topNotes && (
                        <div className="flex flex-wrap gap-x-1.5">
                          <span className="font-semibold text-espresso shrink-0">Top Notes:</span>
                          <span className="text-umber" dir="auto">{parsed.topNotes}</span>
                        </div>
                      )}
                      {parsed.middleNotes && (
                        <div className="flex flex-wrap gap-x-1.5">
                          <span className="font-semibold text-espresso shrink-0">Middle Notes:</span>
                          <span className="text-umber" dir="auto">{parsed.middleNotes}</span>
                        </div>
                      )}
                      {parsed.baseNotes && (
                        <div className="flex flex-wrap gap-x-1.5">
                          <span className="font-semibold text-espresso shrink-0">Base Notes:</span>
                          <span className="text-umber" dir="auto">{parsed.baseNotes}</span>
                        </div>
                      )}
                      {parsed.bestFor && (
                        <div className="flex flex-wrap gap-x-1.5 pt-1 border-t border-warm-border/60">
                          <span className="font-semibold text-espresso shrink-0">Best For:</span>
                          <span className="text-umber" dir="auto">{parsed.bestFor}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })()}

            {hasSizes && (
              <div className="pt-2">
                <p className="text-xs uppercase tracking-[0.14em] text-espresso mb-2">
                  Select Size
                </p>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.sizes.map((s, idx) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setSelectedSizeIdx(idx)}
                      className={`px-3.5 py-1.5 text-xs uppercase tracking-wider border transition-colors ${
                        idx === selectedSizeIdx
                          ? "bg-espresso text-ivory border-espresso"
                          : "bg-ivory text-espresso border-warm-border hover:border-gold"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center gap-2 text-xs text-umber bg-sand/70 border border-warm-border px-3 py-2">
              <Gift className="w-4 h-4 text-gold-deep shrink-0" />
              <span>{BRAND.freeSampleHighlight}</span>
            </div>
          </div>

          <div className="space-y-2.5 pt-2">
            {isAdmin ? (
              <Link
                href={`/admin?edit=${encodeURIComponent(quickViewProduct.id)}`}
                onClick={closeQuickView}
                className="w-full py-3 bg-espresso text-gold-light hover:bg-gold-deep hover:text-ivory text-xs uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Edit3 className="w-4 h-4" />
                <span>Edit Product in Admin</span>
              </Link>
            ) : (
              <button
                type="button"
                onClick={handleAdd}
                className="w-full py-3 bg-espresso text-ivory hover:bg-gold-deep text-xs uppercase tracking-[0.18em] font-medium flex items-center justify-center gap-2 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>
            )}
            <Link
              href={`/products/${quickViewProduct.slug}`}
              onClick={closeQuickView}
              className="block w-full text-center py-2.5 border border-warm-border text-xs uppercase tracking-[0.16em] text-espresso hover:border-espresso transition-colors"
            >
              View Full Details
            </Link>
          </div>
        </div>
        </div>
      </div>
    </div>
  );
}
