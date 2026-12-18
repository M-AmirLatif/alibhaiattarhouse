"use client";

import { MessageCircle } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { useAdminMode } from "@/components/AdminModeContext";

export function FloatingWhatsApp() {
  const { isAdmin, isAdminRoute } = useAdminMode();

  if (isAdmin || isAdminRoute) return null;

  const href = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
    "Assalam-o-Alaikum Ali Bhai Attar House, I have a question about your products."
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-8 right-4 sm:bottom-5 sm:right-5 z-30 inline-flex items-center gap-2 rounded-full bg-[#1e7e48] text-white p-2.5 sm:px-4 sm:py-3 shadow-md hover:bg-[#166337] transition-transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-gold"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="hidden sm:inline text-xs font-medium tracking-wide">WhatsApp</span>
    </a>
  );
}
