"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Gift, ShoppingBag, Truck, Wallet, MessageCircle } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { formatPKR, getDiscountPercent, type Product } from "@/lib/products";
import { useCart } from "@/components/CartContext";

interface ProductDetailViewProps {
  product: Product;
}

export function ProductDetailView({ product }: ProductDetailViewProps) {
  const { addItem } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);

  const hasSizes = product.sizes && product.sizes.length > 0;
  const activeSize = hasSizes ? product.sizes[selectedSizeIdx] : null;
  const displayPrice = activeSize ? activeSize.price : product.price;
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
      sizeLabel: activeSize?.label,
      price: displayPrice,
    });
  };

  const whatsappDirect = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    `Assalam-o-Alaikum, I would like to inquire about "${product.name}"${
      activeSize ? ` (${activeSize.label})` : ""
    }.`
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
      <div className="space-y-6 bg-alabaster border border-warm-border p-6 sm:p-10">
        <div className="space-y-2 border-b border-warm-border pb-6">
          <Link
            href={`/collections/${product.category}`}
            className="inline-block text-[11px] uppercase tracking-[0.22em] text-gold-deep hover:underline"
          >
            {product.category.replace("-", " ")}
          </Link>
          <h1 className="font-serif-display text-3xl sm:text-5xl text-espresso font-semibold">
            {product.name}
          </h1>
          {product.urduName && (
            <p className="font-urdu text-2xl text-umber" dir="rtl">
              {product.urduName}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2 text-lg">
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

        {product.description && (
          <p className="text-sm text-umber leading-relaxed whitespace-pre-line" dir="auto">
            {product.description}
          </p>
        )}

        {hasSizes && (
          <div className="space-y-2.5">
            <p className="text-xs uppercase tracking-[0.16em] text-espresso font-medium">
              Select Size
            </p>
            <div className="flex flex-wrap gap-2.5">
              {product.sizes.map((s, idx) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => setSelectedSizeIdx(idx)}
                  className={`px-4 py-2 text-xs uppercase tracking-wider border transition-colors ${
                    idx === selectedSizeIdx
                      ? "bg-espresso text-ivory border-espresso"
                      : "bg-ivory text-espresso border-warm-border hover:border-gold-deep"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-3 pt-2">
          <button
            type="button"
            onClick={handleAdd}
            className="w-full py-4 bg-espresso hover:bg-gold-deep text-ivory text-xs uppercase tracking-[0.2em] font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Add to Cart</span>
          </button>

          <a
            href={whatsappDirect}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 border border-warm-border hover:border-espresso bg-ivory text-espresso text-xs uppercase tracking-[0.18em] font-medium flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#1e7e48]" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>

        <div className="pt-4 border-t border-warm-border space-y-2.5 text-xs text-umber">
          <div className="flex items-center gap-2.5">
            <Gift className="w-4 h-4 text-gold-deep shrink-0" />
            <span>{BRAND.freeSampleHighlight}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Truck className="w-4 h-4 text-gold-deep shrink-0" />
            <span>{BRAND.shipping}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Wallet className="w-4 h-4 text-gold-deep shrink-0" />
            <span>{BRAND.paymentMethod}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
