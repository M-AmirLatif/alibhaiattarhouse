"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Shield, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { useAdminMode } from "@/components/AdminModeContext";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  const { t } = useLanguage();
  const { isAdmin, setIsAdmin, isAdminRoute } = useAdminMode();
  const router = useRouter();

  // On /admin itself, hide the customer announcement bar
  if (isAdminRoute) return null;

  // When signed in as Admin browsing the storefront, show Admin Mode control bar
  if (isAdmin) {
    const handleExitAdmin = async () => {
      await fetch("/api/admin/logout", { method: "POST" });
      setIsAdmin(false);
      router.refresh();
    };

    return (
      <div className="bg-espresso text-ivory text-xs py-2.5 px-4 border-b border-gold/50">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-3">
          <div className="flex items-center justify-center sm:justify-start gap-2 text-gold-light font-medium text-center sm:text-left leading-snug">
            <Shield className="w-4 h-4 shrink-0" />
            <span>Admin Mode Active — Edit or Delete any product directly on the site</span>
          </div>
          <div className="flex items-center justify-center sm:justify-end gap-2.5 w-full sm:w-auto shrink-0">
            <Link
              href="/admin"
              className="px-3.5 py-1.5 bg-gold text-espresso hover:bg-gold-light text-[11px] uppercase tracking-wider font-semibold transition-colors whitespace-nowrap"
            >
              Admin Dashboard
            </Link>
            <button
              type="button"
              onClick={handleExitAdmin}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-ivory/30 text-ivory hover:border-gold-light text-[11px] uppercase tracking-wider transition-colors whitespace-nowrap"
            >
              <LogOut className="w-3 h-3" />
              <span>Exit Admin</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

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
