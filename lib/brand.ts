export const BRAND = {
  name: "Ali Bhai Attar House",
  urduName: "علی بھائی عطر ہاؤس",
  shortName: "ALI BHAI",
  subtitle: "ATTAR HOUSE",
  tagline: "Pure Attars & Oud",
  logoPath: "/images/logo/logo-final.png",
  address: "Lahore Rd, Raiwind, Pakistan",
  plusCode: "764G+F2",
  fullAddress: "Lahore Rd, Raiwind, Pakistan (Plus Code 764G+F2)",
  phoneDisplay: "+92 310 1413887",
  whatsappNumber: "923101413887",
  hours: "Open daily, closes 11 PM",
  shipping: "TCS shipping nationwide",
  deliveryPolicy: "Nationwide TCS delivery (charges confirmed by city before payment)",
  paymentMethod: "Full Advance Payment Only (No COD)",
  onlinePaymentMethods: "JazzCash • Easypaisa • Bank Transfer",
  trustedSince: "2024",
  googleRating: {
    score: "4.4",
    count: 23,
  },
  freeSampleHighlight: "Free sample with every order",
} as const;

export const GOOGLE_REVIEWS = [
  {
    id: "review-1",
    text: "Parcel always deliver on time. And packaging is also good.",
    source: "Google review",
  },
  {
    id: "review-2",
    text: "They always send original products at a reasonable price.",
    source: "Google review",
  },
  {
    id: "review-3",
    text: "Very highly quality perfume with great service and with reasonable price.",
    source: "Google review",
  },
  {
    id: "review-4",
    text: "Best perfumes with some gifts in shape of samples.",
    source: "Google review",
  },
] as const;

export const CATEGORIES = [
  {
    slug: "mens-perfumes",
    name: "Men's Perfumes",
    urduName: "مردانہ پرفیومز",
    description: "Attars and fragrances crafted for men.",
  },
  {
    slug: "womens-perfumes",
    name: "Women's Perfumes",
    urduName: "زنانہ پرفیومز",
    description: "Attars and fragrances crafted for women.",
  },
  {
    slug: "unisex-perfumes",
    name: "Unisex Perfumes",
    urduName: "یونیسیکس پرفیومز",
    description: "Versatile attars and fragrances for both men and women.",
  },
  {
    slug: "everyday-oud",
    name: "Everyday Oud",
    urduName: "روزمرہ عود",
    description: "Approachable oud fragrances for daily wear.",
  },
  {
    slug: "traditional-oud",
    name: "Traditional Oud",
    urduName: "روایتی عود",
    description: "Classic traditional oud selections.",
  },
  {
    slug: "premium-oud-oil",
    name: "Premium Oud Oil",
    urduName: "پریمیم عود آئل",
    description: "Concentrated pure oud oil selections.",
  },
  {
    slug: "attars",
    name: "Attars",
    urduName: "عطر",
    description: "Concentrated traditional perfume oils.",
  },
  {
    slug: "mens-attars",
    name: "Men's Attars",
    urduName: "مردانہ عطر",
    description: "Concentrated pure attars crafted for men.",
  },
  {
    slug: "womens-attars",
    name: "Women's Attars",
    urduName: "زنانہ عطر",
    description: "Concentrated pure attars crafted for women.",
  },
  {
    slug: "unisex-attars",
    name: "Unisex Attars",
    urduName: "یونیسیکس عطر",
    description: "Concentrated pure attars for both men and women.",
  },
  {
    slug: "top-selling-ittars",
    name: "Top Selling Ittars",
    urduName: "ٹاپ سیلنگ عطر",
    description: "Our most loved and top selling pure attars.",
  },
  {
    slug: "oud",
    name: "Oud",
    urduName: "عود",
    description: "Oud and luxury fragrance selections.",
  },
  {
    slug: "tasbeeh",
    name: "Tasbeeh",
    urduName: "تسبیح",
    description: "Traditional tasbeeh beads.",
  },
  {
    slug: "empty-bottles",
    name: "Empty Bottles",
    urduName: "خالی بوتلیں",
    description: "Attar bottles and vials.",
  },
  {
    slug: "men",
    name: "Men",
    urduName: "مردانہ",
    description: "Attars and fragrances crafted for men.",
  },
  {
    slug: "women",
    name: "Women",
    urduName: "زنانہ",
    description: "Attars and fragrances crafted for women.",
  },
  {
    slug: "unisex",
    name: "Unisex",
    urduName: "یونیسیکس",
    description: "Versatile attars and fragrances for both men and women.",
  },
  {
    slug: "janan-perfumes",
    name: "Janan Perfumes",
    urduName: "جانان پرفیومز",
    description: "Janan perfume collection.",
  },
  {
    slug: "branded-perfumes",
    name: "Branded Perfumes",
    urduName: "برانڈڈ پرفیومز",
    description: "Branded perfumes including J., Ajmal, Janan & signature scents.",
  },
] as const;

export type CategorySlug = (typeof CATEGORIES)[number]["slug"];
