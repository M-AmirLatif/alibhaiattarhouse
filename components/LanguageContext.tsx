"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Lang = "en" | "ur";

const DICTIONARY = {
  en: {
    announcement: "Free sample with every order • TCS shipping nationwide • Advance Payment Only",
    browse: "Browse",
    cart: "Cart",
    home: "Home",
    shopAll: "Shop All",
    collections: "Collections",
    findYourScent: "Find Your Scent",
    about: "About",
    contact: "Contact",
    faqs: "FAQs",
    heroEyebrow: "Lahore Rd, Raiwind • Trusted Since 2024",
    heroTitle: "Pure Attars & Traditional Oud",
    heroSubtitle:
      "Concentrated perfume oils, oud, and luxury fragrances — delivered nationwide via TCS with Advance Payment and a free sample on every order.",
    shopNow: "Shop Now",
    orderOnWhatsapp: "Order on WhatsApp",
    exploreAttars: "Explore Attars",
    bestSellers: "Best Sellers",
    newArrivals: "New Arrivals",
    shopByCollection: "Shop by Collection",
    pureAttars: "Pure Attars",
    oudCollection: "Oud Collection",
    tasbeeh: "Tasbeeh",
    emptyBottles: "Empty Bottles",
    viewAll: "View All",
    addToCart: "Add to Cart",
    quickView: "Quick View",
    back: "Back",
    size: "Size",
    longevity: "Longevity",
    aboutTitle: "About Ali Bhai Attar House",
    readOurStory: "Read Our Story",
    whatCustomersSay: "What Customers Say",
    yourCart: "Your Cart",
    emptyCart: "Your cart is empty",
    emptyCartHint: "Explore our pure attars, oud, and traditional collections.",
    estimatedSubtotal: "Estimated Subtotal",
    advancePaymentTitle: "Advance Payment Order Details",
    advancePaymentOnly: "Advance Payment Only",
    advanceNote:
      "Advance payment (JazzCash / Easypaisa / Bank Transfer) is confirmed on WhatsApp before TCS dispatch.",
    placeOrderWhatsapp: "Order via WhatsApp (Advance Payment)",
    clearCart: "Clear cart",
    fullNamePlaceholder: "Full Name *",
    phonePlaceholder: "Phone / WhatsApp Number (e.g. 03XX-XXXXXXX) *",
    addressPlaceholder: "Complete Delivery Address *",
    cityPlaceholder: "City (e.g. Lahore, Karachi, Islamabad) *",
    customerCare: "Customer Care",
    deliveryReturns: "Delivery & Returns",
    privacyTerms: "Privacy & Terms",
    orderUpdates: "Order & Updates",
    messageWhatsapp: "Message on WhatsApp",
    findUs: "Open in Google Maps",
    searchPlaceholder: "Search attars, oud, bottles (English or اردو)...",
    allLabel: "All",
    priceLabel: "Price",
    sortLabel: "Sort",
    allPrices: "All Prices",
    under1500: "Under PKR 1,500",
    range1500to3000: "PKR 1,500 – 3,000",
    above3000: "Above PKR 3,000",
    sortFeatured: "Featured",
    sortPriceAsc: "Price: Low to High",
    sortPriceDesc: "Price: High to Low",
    sortNameAsc: "Name: A–Z",
    noItemsFound: "No items found",
    noItemsHint: "Try clearing your search or selecting another category or price range.",
    showingLabel: "Showing",
    itemsLabel: "items",
  },
  ur: {
    announcement: "ہر آرڈر کے ساتھ مفت سیمپل • ملک بھر میں ٹی سی ایس ڈیلیوری • صرف ایڈوانس ادائیگی",
    browse: "تلاش",
    cart: "کارٹ",
    home: "ہوم",
    shopAll: "تمام مصنوعات",
    collections: "کلیکشنز",
    findYourScent: "اپنی خوشبو چنیں",
    about: "ہمارے بارے میں",
    contact: "رابطہ",
    faqs: "سوالات",
    heroEyebrow: "لاہور روڈ، رائیونڈ • 2024 سے قابلِ اعتماد",
    heroTitle: "خالص عطر اور روایتی عود",
    heroSubtitle:
      "خالص پرفیوم آئل، عود اور شاندار خوشبوئیں — ایڈوانس ادائیگی اور ہر آرڈر کے ساتھ مفت سیمپل کے ساتھ ملک بھر میں ٹی سی ایس ڈیلیوری۔",
    shopNow: "خریداری کریں",
    orderOnWhatsapp: "واٹس ایپ پر آرڈر کریں",
    exploreAttars: "عطر دیکھیں",
    bestSellers: "سب سے زیادہ فروخت",
    newArrivals: "نئی آمد",
    shopByCollection: "کلیکشن کے مطابق خریداری",
    pureAttars: "خالص عطر",
    oudCollection: "عود کلیکشن",
    tasbeeh: "تسبیح",
    emptyBottles: "خالی بوتلیں",
    viewAll: "سب دیکھیں",
    addToCart: "کارٹ میں شامل کریں",
    quickView: "فوری جھلک",
    back: "واپس",
    size: "سائز",
    longevity: "پائیداری",
    aboutTitle: "علی بھائی عطر ہاؤس کے بارے میں",
    readOurStory: "ہماری کہانی پڑھیں",
    whatCustomersSay: "صارفین کی رائے",
    yourCart: "آپ کا کارٹ",
    emptyCart: "آپ کا کارٹ خالی ہے",
    emptyCartHint: "ہمارے خالص عطر، عود اور روایتی کلیکشنز دیکھیں۔",
    estimatedSubtotal: "کل تخمینہ",
    advancePaymentTitle: "ایڈوانس ادائیگی آرڈر کی تفصیلات",
    advancePaymentOnly: "صرف ایڈوانس ادائیگی",
    advanceNote:
      "ٹی سی ایس ڈسپیچ سے قبل واٹس ایپ پر ایڈوانس ادائیگی (جاز کیش / ایزی پیسہ / بینک ٹرانسفر) کنفرم کی جاتی ہے۔",
    placeOrderWhatsapp: "واٹس ایپ پر آرڈر کریں (ایڈوانس ادائیگی)",
    clearCart: "کارٹ صاف کریں",
    fullNamePlaceholder: "پورا نام *",
    phonePlaceholder: "فون / واٹس ایپ نمبر *",
    addressPlaceholder: "مکمل پتہ *",
    cityPlaceholder: "شہر (مثلاً لاہور، کراچی، اسلام آباد) *",
    customerCare: "کسٹمر کیئر",
    deliveryReturns: "ڈیلیوری اور واپسی",
    privacyTerms: "پرائیویسی اور شرائط",
    orderUpdates: "آرڈر اور اپڈیٹس",
    messageWhatsapp: "واٹس ایپ پر میسج کریں",
    findUs: "گوگل میپس پر دیکھیں",
    searchPlaceholder: "عطر، عود، بوتل تلاش کریں (اردو یا انگلش)...",
    allLabel: "سب",
    priceLabel: "قیمت",
    sortLabel: "ترتیب",
    allPrices: "تمام قیمتیں",
    under1500: "PKR 1,500 سے کم",
    range1500to3000: "PKR 1,500 – 3,000",
    above3000: "PKR 3,000 سے زیادہ",
    sortFeatured: "نمایاں",
    sortPriceAsc: "کم سے زیادہ قیمت",
    sortPriceDesc: "زیادہ سے کم قیمت",
    sortNameAsc: "نام: A–Z",
    noItemsFound: "کوئی پروڈکٹ نہیں ملی",
    noItemsHint: "تلاش صاف کریں یا دوسری کیٹیگری یا قیمت منتخب کریں۔",
    showingLabel: "کل",
    itemsLabel: "آئٹمز",
  },
} as const;

type TranslationKeys = keyof typeof DICTIONARY.en;

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (key: TranslationKeys) => string;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const LANG_KEY = "ali-bhai-lang-v1";

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      if (saved === "en" || saved === "ur") {
        setLangState(saved);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "ur" ? "ur" : "en";
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(LANG_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleLang = () => setLang(lang === "en" ? "ur" : "en");
  const t = (key: TranslationKeys) => DICTIONARY[lang][key];

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, isRtl: lang === "ur" }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
