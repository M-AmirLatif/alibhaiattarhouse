"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { BRAND } from "@/lib/brand";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div className="relative bg-espresso text-ivory text-[10px] sm:text-xs tracking-[0.1em] sm:tracking-[0.14em] uppercase py-2.5 px-9 text-center border-b border-gold/25">
      <p className="font-medium">
        {BRAND.freeSampleHighlight} <span className="text-gold-light mx-2">•</span>{" "}
        {BRAND.shipping} <span className="text-gold-light mx-2">•</span> {BRAND.paymentMethod}
      </p>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 text-ivory/70 hover:text-ivory p-1 transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
