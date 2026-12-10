"use client";

import Link from "next/link";
import Image from "next/image";
import { Eye } from "lucide-react";
import { formatPKR, getDiscountPercent, type Product } from "@/lib/products";
import { useCart } from "@/components/CartContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { openQuickView } = useCart();
  const primaryImage = product.images[0] || "/images/logo/logo-3.png";
  const discount = getDiscountPercent(product.price, product.oldPrice);
  const showSaleBadge = product.oldPrice !== null && product.oldPrice > 0;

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

        <button
          type="button"
          onClick={() => openQuickView(product)}
          className="absolute inset-x-3 bottom-3 bg-alabaster/95 text-espresso border border-warm-border py-2 px-3 text-[11px] uppercase tracking-[0.16em] font-medium flex items-center justify-center gap-1.5 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 focus:opacity-100 focus:translate-y-0 transition-all duration-200 hover:bg-espresso hover:text-ivory"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Quick View</span>
        </button>
      </div>

      <div className="pt-3 text-center space-y-1">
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

        <div className="flex items-center justify-center gap-2 text-xs text-umber">
          {product.oldPrice !== null && (
            <span className="line-through text-umber/65">{formatPKR(product.oldPrice)}</span>
          )}
          <span className="font-medium text-espresso">{formatPKR(product.price)}</span>
          {discount !== null && (
            <span className="text-sale font-medium">Save {discount}%</span>
          )}
        </div>
      </div>
    </article>
  );
}
