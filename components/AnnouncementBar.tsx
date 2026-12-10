"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  const { t } = useLanguage();
  if (!visible) return null;

  return (
    <div className="relative bg-espresso text-ivory text-[10px] sm:text-xs tracking-[0.1em] sm:tracking-[0.14em] uppercase py-2.5 px-9 text-center border-b border-gold/40">
      <p className="font-medium text-gold-light">{t("announcement")}</p>
      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 text-ivory/70 hover:text-gold-light p-1 transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
