import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/lib/brand";
import { hasScentQuizProducts } from "@/lib/products";
import { CartProvider } from "@/components/CartContext";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { CartDrawer } from "@/components/CartDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const notoUrdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: ["400", "600", "700"],
  variable: "--font-noto-urdu",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://ali-bhai-attar-house.vercel.app"
  ),
  title: {
    default: `${BRAND.name} | ${BRAND.tagline} — Raiwind, Lahore`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "Traditional attars (concentrated perfume oils), oud, perfumes, tasbeeh, and attar bottles from Ali Bhai Attar House, Lahore Rd, Raiwind. Nationwide TCS Cash on Delivery with a free sample on every order.",
  openGraph: {
    title: `${BRAND.name} | ${BRAND.tagline}`,
    description:
      "Pure attars, oud, and fragrances from Raiwind, Lahore. Original products, good packaging, free sample with every order, and TCS Cash on Delivery across Pakistan.",
    type: "website",
    locale: "en_PK",
    siteName: BRAND.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} | ${BRAND.tagline}`,
    description:
      "Pure attars, oud, and fragrances from Raiwind, Lahore. Free sample with every order & TCS Cash on Delivery across Pakistan.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const showScentQuiz = hasScentQuizProducts();

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${notoUrdu.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-ivory text-espresso">
        <CartProvider>
          <AnnouncementBar />
          <Header showScentQuiz={showScentQuiz} />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <QuickViewModal />
          <FloatingWhatsApp />
        </CartProvider>
      </body>
    </html>
  );
}
