"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ProductCornerLogo } from "@/components/ProductCornerLogo";
import {
  Clock,
  Edit3,
  Gift,
  MessageCircle,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Truck,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import {
  formatPKR,
  formatScentFamilyLabels,
  getDiscountPercent,
  parseFragranceDescription,
  type Product,
} from "@/lib/products";
import { useCart } from "@/components/CartContext";
import { useLanguage } from "@/components/LanguageContext";
import { useAdminMode } from "@/components/AdminModeContext";
import { ConfirmModal } from "@/components/ConfirmModal";

interface ProductDetailViewProps {
  product: Product;
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const { addItem } = useCart();
  const { t } = useLanguage();
  const { isAdmin } = useAdminMode();
  const router = useRouter();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const hasSizes = product.sizes && product.sizes.length > 0;
  const activeSize = hasSizes ? product.sizes[selectedSizeIdx] : null;
  const displaySize = activeSize?.label || product.size || "";
  const displayPrice = activeSize
    ? activeSize.price > 0
      ? activeSize.price
      : null
    : product.price;
  const displayOldPrice = activeSize ? (activeSize.oldPrice ?? null) : product.oldPrice;
  const discount = getDiscountPercent(displayPrice, displayOldPrice);
  const currentImg = product.images[selectedImage] || product.images[0] || BRAND.logoPath;

  const handleAdd = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      urduName: product.urduName,
      image: product.images[0] || BRAND.logoPath,
      sizeLabel: displaySize || undefined,
      price: displayPrice,
    });
  };

  const whatsappDirect = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    `Assalam-o-Alaikum ${BRAND.name}, I would like to order "${product.name}"${
      displaySize ? ` (${displaySize})` : ""
    } — ${formatPKR(displayPrice)} (${BRAND.paymentMethod}).`
  )}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
      {/* Gallery */}
      <div className="space-y-4">
        <div className="relative aspect-[3/4] w-full bg-sand border border-warm-border overflow-hidden">
          <Image
            src={currentImg}
            alt={product.name}
            fill
            priority
            quality={95}
            sizes="(max-width: 1024px) 100vw, 800px"
            className="object-cover"
          />
          {displayOldPrice !== null && displayOldPrice > 0 && (
            <span className="absolute top-3 right-3 bg-sale text-ivory text-xs uppercase tracking-[0.16em] px-3 py-1 font-medium">
              Sale
            </span>
          )}
          <ProductCornerLogo size="lg" />
        </div>

        {product.images.length > 1 && (
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-3">
            {product.images.map((img, idx) => (
              <button
                key={img}
                type="button"
                onClick={() => setSelectedImage(idx)}
                className={`relative aspect-[3/4] border overflow-hidden bg-sand ${
                  idx === selectedImage
                    ? "border-espresso ring-2 ring-gold"
                    : "border-warm-border hover:border-gold-deep"
                }`}
              >
                <Image src={img} alt="" fill quality={95} sizes="180px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div className="space-y-4 sm:space-y-5 bg-alabaster border border-warm-border p-4 sm:p-8">
        <div className="space-y-1.5 sm:space-y-2 border-b border-warm-border pb-4">
          <Link
            href={`/collections/${product.category}`}
            className="inline-block text-[11px] uppercase tracking-[0.22em] text-gold-deep hover:underline"
          >
            {product.category.replace("-", " ")}
          </Link>
          <h1 className="font-serif-display text-2xl sm:text-4xl text-espresso font-semibold leading-tight">
            {product.name}
          </h1>
          {product.urduName && (
            <p className="font-urdu text-xl sm:text-2xl text-umber" dir="rtl">
              {product.urduName}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2.5 pt-1 text-lg">
            {displayOldPrice !== null && (
              <span className="line-through text-umber/65 text-base">
                {formatPKR(displayOldPrice)}
              </span>
            )}
            <span className="font-semibold text-espresso">{formatPKR(displayPrice)}</span>
            {discount !== null && (
              <span className="text-xs bg-sale text-ivory px-2.5 py-1 uppercase tracking-wider">
                Save {discount}%
              </span>
            )}
          </div>
        </div>

        {/* Size & Longevity Specs */}
        {(displaySize || product.longevity) && (
          <div className={`grid gap-2.5 text-xs ${displaySize && product.longevity ? "grid-cols-2" : "grid-cols-1"}`}>
            {displaySize && (
              <div className="border border-warm-border bg-ivory px-3 py-2.5 flex items-center gap-2">
                <Ruler className="w-4 h-4 text-gold-deep shrink-0" />
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-umber">
                    {t("size")}
                  </span>
                  <span className="font-semibold text-espresso">{displaySize}</span>
                </div>
              </div>
            )}
            {product.longevity && (
              <div className="border border-warm-border bg-ivory px-3 py-2.5 flex items-center gap-2">
                <Clock className="w-4 h-4 text-gold-deep shrink-0" />
                <div>
                  <span className="block text-[10px] uppercase tracking-wider text-umber">
                    {t("longevity")}
                  </span>
                  <span className="font-semibold text-espresso">{product.longevity}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {hasSizes && (
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-[0.16em] text-espresso font-medium">
              Select {t("size")}
            </p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s, idx) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setSelectedSizeIdx(idx)}
                  className={`px-3.5 py-1.5 text-xs uppercase tracking-wider border transition-colors ${
                    idx === selectedSizeIdx
                      ? "bg-espresso text-gold-light border-espresso"
                      : "bg-ivory text-espresso border-warm-border hover:border-gold-deep"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-2.5 pt-1">
          {isAdmin ? (
            <>
              <Link
                href={`/admin?edit=${encodeURIComponent(product.id)}`}
                className="w-full py-3.5 bg-espresso hover:bg-gold-deep text-gold-light hover:text-ivory text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Edit3 className="w-4 h-4" />
                <span>Edit Product in Admin</span>
              </Link>
              <button
                type="button"
                disabled={deleting}
                onClick={() => setConfirmOpen(true)}
                className="w-full py-3 border border-sale text-sale hover:bg-sale hover:text-white text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
              >
                <Trash2 className="w-4 h-4" />
                <span>{deleting ? "Deleting..." : "Delete Product"}</span>
              </button>
            </>
          ) : (
            <>
              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 bg-[#1e7e48] hover:bg-[#166337] text-white text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t("orderOnWhatsapp")}</span>
              </a>

              <button
                type="button"
                onClick={handleAdd}
                className="w-full py-3 bg-espresso hover:bg-gold-deep text-ivory text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{t("addToCart")}</span>
              </button>
            </>
          )}
        </div>

        {(() => {
          const scentLabels = formatScentFamilyLabels(product.scentFamily);
          const parsed = parseFragranceDescription(product.description);
          const hasNotes =
            parsed.topNotes || parsed.middleNotes || parsed.baseNotes || parsed.bestFor;
          return (
            <>
              {scentLabels.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {scentLabels.map((label) => (
                    <span
                      key={label}
                      className="text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 bg-ivory border border-gold/40 text-gold-deep font-medium"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              )}

              {parsed.story && (
                <p className="text-sm text-umber leading-relaxed whitespace-pre-line" dir="auto">
                  {parsed.story}
                </p>
              )}

              {hasNotes && (
                <div className="border border-warm-border bg-ivory p-3.5 space-y-2 text-xs">
                  <p className="text-[10px] uppercase tracking-[0.18em] font-semibold text-gold-deep">
                    Fragrance Notes
                  </p>
                  {parsed.topNotes && (
                    <div className="flex flex-col sm:flex-row sm:gap-2">
                      <span className="font-semibold text-espresso shrink-0">Top Notes:</span>
                      <span className="text-umber" dir="auto">{parsed.topNotes}</span>
                    </div>
                  )}
                  {parsed.middleNotes && (
                    <div className="flex flex-col sm:flex-row sm:gap-2">
                      <span className="font-semibold text-espresso shrink-0">Middle Notes:</span>
                      <span className="text-umber" dir="auto">{parsed.middleNotes}</span>
                    </div>
                  )}
                  {parsed.baseNotes && (
                    <div className="flex flex-col sm:flex-row sm:gap-2">
                      <span className="font-semibold text-espresso shrink-0">Base Notes:</span>
                      <span className="text-umber" dir="auto">{parsed.baseNotes}</span>
                    </div>
                  )}
                  {parsed.bestFor && (
                    <div className="flex flex-col sm:flex-row sm:gap-2 pt-1 border-t border-warm-border/70">
                      <span className="font-semibold text-espresso shrink-0">Best For:</span>
                      <span className="text-umber" dir="auto">{parsed.bestFor}</span>
                    </div>
                  )}
                </div>
              )}
            </>
          );
        })()}

        <div className="pt-4 border-t border-warm-border space-y-2.5 text-xs text-umber">
          <div className="flex items-center gap-2.5">
            <Gift className="w-4 h-4 text-gold-deep shrink-0" />
            <span>{BRAND.freeSampleHighlight}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Truck className="w-4 h-4 text-gold-deep shrink-0" />
            <span>{BRAND.deliveryPolicy}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-4 h-4 text-gold-deep shrink-0" />
            <span>
              {BRAND.paymentMethod} — {BRAND.onlinePaymentMethods}
            </span>
          </div>
        </div>
      </div>
      <ConfirmModal
        open={confirmOpen}
        title="Delete Product"
        message={`Are you sure you want to permanently delete "${product.name}"? This will remove it from your live storefront.`}
        confirmLabel="Yes, Delete Product"
        loading={deleting}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={async () => {
          setDeleting(true);
          try {
            const res = await fetch(`/api/admin/products/${product.id}`, {
              method: "DELETE",
            });
            if (res.ok) {
              setConfirmOpen(false);
              router.push("/shop");
              router.refresh();
            }
          } finally {
            setDeleting(false);
          }
        }}
      />
    </div>
  );
}
