"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Gift, Minus, Plus, ShoppingBag, Trash2, X, MessageCircle } from "lucide-react";
import { useCart } from "@/components/CartContext";
import { formatPKR, getAdvanceAmount } from "@/lib/products";
import { BRAND } from "@/lib/brand";

export function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
    hasUnpricedItems,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !city.trim()) {
      setError("Please fill in your name, phone, address, and city.");
      return;
    }
    setError("");

    const advanceAmount = getAdvanceAmount(subtotal);
    const remainingCod = Math.max(0, subtotal - advanceAmount);

    const lines = [
      `Assalam-o-Alaikum *${BRAND.name}*,`,
      `I would like to place a COD order:`,
      ``,
      `*Order Items:*`,
      ...items.map((item, idx) => {
        const sizeText = item.sizeLabel ? ` (${item.sizeLabel})` : "";
        const priceText =
          item.price !== null ? formatPKR(item.price * item.quantity) : "Price on request";
        return `${idx + 1}. ${item.name}${sizeText} x ${item.quantity} — ${priceText}`;
      }),
      ``,
      `*Subtotal:* ${hasUnpricedItems && subtotal === 0 ? "To be confirmed" : formatPKR(subtotal)}`,
      ...(advanceAmount > 0
        ? [
            `*Advance Payment:* ${formatPKR(advanceAmount)} (confirmed on WhatsApp before dispatch)`,
            `*Remaining COD on Delivery:* ${formatPKR(remainingCod)}`,
          ]
        : [`*Payment Method:* ${BRAND.paymentMethod}`]),
      `*Delivery:* ${BRAND.shipping}`,
      `*Note:* ${BRAND.freeSampleHighlight}`,
      ``,
      `*Customer Details:*`,
      `Name: ${customerName.trim()}`,
      `Phone: ${phone.trim()}`,
      `Address: ${address.trim()}`,
      `City: ${city.trim()}`,
    ];

    const url = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-espresso/55 backdrop-blur-xs"
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Cart"
        className="relative z-10 w-full max-w-md bg-alabaster border-l border-warm-border h-full flex flex-col shadow-2xl"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-warm-border">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-gold-deep" />
            <h2 className="font-serif-display text-xl tracking-wide uppercase font-semibold">
              Your Cart
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="p-1.5 text-espresso hover:text-gold-deep"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-sand/80 px-6 py-2.5 border-b border-warm-border flex items-center gap-2 text-xs text-espresso">
          <Gift className="w-4 h-4 text-gold-deep shrink-0" />
          <span>{BRAND.freeSampleHighlight} • {BRAND.paymentMethod}</span>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          {items.length === 0 ? (
            <div className="text-center py-16 space-y-3">
              <ShoppingBag className="w-10 h-10 text-umber/50 mx-auto" />
              <p className="font-serif-display text-xl text-espresso">Your cart is empty</p>
              <p className="text-xs text-umber">
                Explore our pure attars, oud, and traditional collections.
              </p>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-warm-border">
                {items.map((item) => (
                  <li
                    key={`${item.productId}-${item.sizeLabel || "default"}`}
                    className="py-4 flex gap-4"
                  >
                    <div className="relative w-16 h-20 shrink-0 bg-sand border border-warm-border overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs uppercase tracking-[0.12em] font-medium text-espresso truncate">
                            {item.name}
                          </p>
                          {item.sizeLabel && (
                            <p className="text-[11px] text-umber mt-0.5">Size: {item.sizeLabel}</p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.productId, item.sizeLabel)}
                          aria-label={`Remove ${item.name}`}
                          className="text-umber hover:text-sale p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center border border-warm-border bg-ivory">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity - 1, item.sizeLabel)
                            }
                            aria-label="Decrease quantity"
                            className="p-1.5 text-espresso hover:bg-sand"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 text-xs font-medium">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity + 1, item.sizeLabel)
                            }
                            aria-label="Increase quantity"
                            className="p-1.5 text-espresso hover:bg-sand"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <p className="text-xs font-semibold text-espresso">
                          {item.price !== null
                            ? formatPKR(item.price * item.quantity)
                            : "Price on request"}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="border-t border-warm-border pt-4 space-y-2">
                <div className="flex items-center justify-between text-sm font-semibold text-espresso">
                  <span>Estimated Subtotal</span>
                  <span>
                    {hasUnpricedItems && subtotal === 0 ? "Confirm on WhatsApp" : formatPKR(subtotal)}
                  </span>
                </div>
                {getAdvanceAmount(subtotal) > 0 && (
                  <div className="bg-sand/80 border border-warm-border p-3 space-y-1 text-xs">
                    <div className="flex items-center justify-between font-semibold text-espresso">
                      <span>Advance Payment Required</span>
                      <span className="text-gold-deep">
                        {formatPKR(getAdvanceAmount(subtotal))}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-umber">
                      <span>Remaining COD on Delivery</span>
                      <span>{formatPKR(subtotal - getAdvanceAmount(subtotal))}</span>
                    </div>
                    <p className="text-[11px] text-umber pt-1">
                      Orders PKR 3,000+ require PKR 500 advance (PKR 5,000+ require PKR 1,000) via
                      WhatsApp before dispatch.
                    </p>
                  </div>
                )}
                <p className="text-[11px] text-umber">
                  {BRAND.shipping} • {BRAND.paymentMethod}
                </p>
              </div>

              {/* WhatsApp COD Checkout Form */}
              <form onSubmit={handleCheckout} className="space-y-3 border-t border-warm-border pt-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs uppercase tracking-[0.16em] font-semibold text-espresso">
                    COD Order Details
                  </h3>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-[11px] text-umber hover:text-sale underline"
                  >
                    Clear cart
                  </button>
                </div>

                {error && (
                  <p className="text-xs text-sale bg-sale/10 border border-sale/30 px-3 py-2">
                    {error}
                  </p>
                )}

                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs bg-ivory border border-warm-border focus:outline-none focus:border-gold-deep"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone / WhatsApp Number (e.g. 03XX-XXXXXXX) *"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs bg-ivory border border-warm-border focus:outline-none focus:border-gold-deep"
                />
                <input
                  type="text"
                  required
                  placeholder="Complete Delivery Address *"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs bg-ivory border border-warm-border focus:outline-none focus:border-gold-deep"
                />
                <input
                  type="text"
                  required
                  placeholder="City (e.g. Lahore, Karachi, Islamabad) *"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs bg-ivory border border-warm-border focus:outline-none focus:border-gold-deep"
                />

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#1e7e48] hover:bg-[#166337] text-white text-xs uppercase tracking-[0.16em] font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Order via WhatsApp (COD)</span>
                </button>
              </form>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
