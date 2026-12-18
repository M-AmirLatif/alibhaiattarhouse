"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Edit3, Eye, MessageCircle, ShoppingBag, Trash2 } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { formatPKR, getDiscountPercent, type Product } from "@/lib/products";
import { useCart } from "@/components/CartContext";
import { useLanguage } from "@/components/LanguageContext";
import { useAdminMode } from "@/components/AdminModeContext";
import { ConfirmModal } from "@/components/ConfirmModal";
import { ProductCornerLogo } from "@/components/ProductCornerLogo";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { openQuickView, addItem } = useCart();
  const { t } = useLanguage();
  const { isAdmin } = useAdminMode();
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const primaryImage = product.images[0] || BRAND.logoPath;
  const defaultSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : null;
  const activePrice = defaultSize
    ? defaultSize.price > 0
      ? defaultSize.price
      : null
    : product.price;
  const activeOldPrice = defaultSize ? (defaultSize.oldPrice ?? null) : product.oldPrice;
  const discount = getDiscountPercent(activePrice, activeOldPrice);
  const showSaleBadge = activeOldPrice !== null && activeOldPrice > 0;
  const displaySize = defaultSize?.label || product.size || "";
  const badgeSizeLabel =
    product.sizes && product.sizes.length > 1
      ? product.sizes
          .map((s) => s.label.replace(/\s*\(1\s*Tola\)/i, "").trim())
          .join(" • ")
      : displaySize;
  const pricedSizes = (product.sizes || []).filter((s) => s.price > 0).map((s) => s.price);
  const minSizePrice = pricedSizes.length > 1 ? Math.min(...pricedSizes) : null;
  const maxSizePrice = pricedSizes.length > 1 ? Math.max(...pricedSizes) : null;

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      urduName: product.urduName,
      image: primaryImage,
      sizeLabel: displaySize || undefined,
      price: activePrice,
    });
  };

  const handleAdminDelete = async () => {
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/products/${product.id}`, { method: "DELETE" });
      if (res.ok) {
        setConfirmOpen(false);
        router.refresh();
      }
    } finally {
      setDeleting(false);
    }
  };

  const whatsappUrl = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    `Assalam-o-Alaikum ${BRAND.name}, I want to order:\nProduct: ${product.name}${
      displaySize ? ` (${displaySize})` : ""
    }\nPrice: ${formatPKR(activePrice)}\nPayment: ${BRAND.paymentMethod}`
  )}`;

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-sand border border-warm-border">
        <Link href={`/products/${product.slug}`} className="block w-full h-full">
          <Image
            src={primaryImage}
            alt={product.name}
            fill
            quality={95}
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {showSaleBadge && (
          <span className="absolute top-2.5 right-2.5 bg-sale text-ivory text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 font-medium">
            Sale
          </span>
        )}

        {badgeSizeLabel && (
          <span className="absolute bottom-2.5 left-2.5 max-w-[calc(100%-1.25rem)] truncate bg-espresso/90 text-gold-light text-[9px] sm:text-[10px] uppercase tracking-[0.1em] px-2 py-1 font-medium transition-opacity duration-200 group-hover:opacity-0">
            {badgeSizeLabel}
          </span>
        )}

        <ProductCornerLogo size="sm" />

        <button
          type="button"
          onClick={() => openQuickView(product)}
          className="absolute inset-x-3 bottom-3 bg-ivory/95 text-espresso border border-warm-border py-2 px-3 text-[11px] uppercase tracking-[0.16em] font-medium flex items-center justify-center gap-1.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 focus:opacity-100 focus:translate-y-0 transition-all duration-200 hover:bg-espresso hover:text-gold-light"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>{t("quickView")}</span>
        </button>
      </div>

      <div className="pt-3 flex-1 flex flex-col text-center space-y-1">
        <Link
          href={`/products/${product.slug}`}
          className="block text-xs sm:text-sm uppercase tracking-[0.12em] text-espresso hover:text-gold-deep transition-colors font-medium"
        >
          {product.name}
        </Link>

        {product.urduName && (
          <p className="font-urdu text-sm text-umber" dir="rtl">
            {product.urduName}
          </p>
        )}

        {product.longevity && (
          <p className="text-[11px] text-gold-deep uppercase tracking-wider">
            {t("longevity")}: {product.longevity}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-umber">
          {activeOldPrice !== null && (
            <span className="line-through text-umber/65">{formatPKR(activeOldPrice)}</span>
          )}
          <span className="font-semibold text-espresso">
            {minSizePrice !== null && maxSizePrice !== null && maxSizePrice > minSizePrice
              ? `PKR ${minSizePrice.toLocaleString("en-PK")} – ${maxSizePrice.toLocaleString("en-PK")}`
              : formatPKR(activePrice)}
          </span>
          {discount !== null && (
            <span className="text-sale font-medium">Save {discount}%</span>
          )}
        </div>

        <div className="pt-2.5 mt-auto space-y-1.5">
          {isAdmin ? (
            <>
              <Link
                href={`/admin?edit=${encodeURIComponent(product.id)}`}
                className="w-full py-2.5 px-3 bg-espresso text-gold-light hover:bg-gold-deep hover:text-ivory text-[11px] uppercase tracking-[0.16em] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit Product</span>
              </Link>
              <button
                type="button"
                disabled={deleting}
                onClick={() => setConfirmOpen(true)}
                className="w-full py-2 px-3 border border-sale text-sale hover:bg-sale hover:text-white text-[10px] uppercase tracking-[0.14em] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors disabled:opacity-60"
              >
                <Trash2 className="w-3 h-3" />
                <span>{deleting ? "Deleting..." : "Delete"}</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleAddToCart}
                className="w-full py-2.5 px-3 bg-espresso text-ivory hover:bg-gold-deep text-[11px] uppercase tracking-[0.16em] font-medium inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>{t("addToCart")}</span>
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 border border-[#1e7e48] text-[#1e7e48] hover:bg-[#1e7e48] hover:text-white text-[10px] uppercase tracking-[0.14em] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageCircle className="w-3 h-3" />
                <span>{t("orderOnWhatsapp")}</span>
              </a>
            </>
          )}
        </div>
      </div>
      <ConfirmModal
        open={confirmOpen}
        title="Delete Product"
        message={`Are you sure you want to permanently delete "${product.name}"? This will remove it from your live storefront.`}
        confirmLabel="Yes, Delete Product"
        loading={deleting}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleAdminDelete}
      />
    </article>
  );
}
