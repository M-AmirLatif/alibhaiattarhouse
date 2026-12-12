import type { CategorySlug } from "@/lib/brand";

export type MainCategoryKey = "attars" | "branded-perfumes" | "oud" | "accessories";

export type FieldGroup = "fragrance" | "tasbeeh" | "bottle";

export interface SubcategoryDef {
  slug: CategorySlug;
  name: string;
  urduName: string;
  fieldGroup: FieldGroup;
  assetFolder: string;
}

export interface MainCategoryDef {
  key: MainCategoryKey;
  name: string;
  urduName: string;
  subcategories: SubcategoryDef[];
}

export const CATALOG_HIERARCHY: MainCategoryDef[] = [
  {
    key: "attars",
    name: "Attars / Ittar",
    urduName: "عطر",
    subcategories: [
      {
        slug: "attars",
        name: "Pure Attars",
        urduName: "خالص عطر",
        fieldGroup: "fragrance",
        assetFolder: "attars",
      },
      {
        slug: "mens-attars",
        name: "Men's Attars",
        urduName: "مردانہ عطر",
        fieldGroup: "fragrance",
        assetFolder: "attars",
      },
      {
        slug: "womens-attars",
        name: "Women's Attars",
        urduName: "زنانہ عطر",
        fieldGroup: "fragrance",
        assetFolder: "attars",
      },
      {
        slug: "unisex-attars",
        name: "Unisex Attars",
        urduName: "یونیسیکس عطر",
        fieldGroup: "fragrance",
        assetFolder: "attars",
      },
      {
        slug: "top-selling-ittars",
        name: "Top Selling Ittars",
        urduName: "ٹاپ سیلنگ عطر",
        fieldGroup: "fragrance",
        assetFolder: "attars",
      },
    ],
  },
  {
    key: "branded-perfumes",
    name: "Branded Perfumes",
    urduName: "برانڈڈ پرفیومز",
    subcategories: [
      {
        slug: "branded-perfumes",
        name: "All Branded Perfumes",
        urduName: "برانڈڈ پرفیومز",
        fieldGroup: "fragrance",
        assetFolder: "attars",
      },
      {
        slug: "mens-perfumes",
        name: "Men's Perfumes",
        urduName: "مردانہ پرفیومز",
        fieldGroup: "fragrance",
        assetFolder: "attars",
      },
      {
        slug: "womens-perfumes",
        name: "Women's Perfumes",
        urduName: "زنانہ پرفیومز",
        fieldGroup: "fragrance",
        assetFolder: "attars",
      },
      {
        slug: "unisex-perfumes",
        name: "Unisex Perfumes",
        urduName: "یونیسیکس پرفیومز",
        fieldGroup: "fragrance",
        assetFolder: "attars",
      },
      {
        slug: "janan-perfumes",
        name: "Janan Perfumes",
        urduName: "جانان پرفیومز",
        fieldGroup: "fragrance",
        assetFolder: "attars",
      },
    ],
  },
  {
    key: "oud",
    name: "Oud",
    urduName: "عود",
    subcategories: [
      {
        slug: "oud",
        name: "All Oud",
        urduName: "عود",
        fieldGroup: "fragrance",
        assetFolder: "oud",
      },
      {
        slug: "everyday-oud",
        name: "Everyday Oud",
        urduName: "روزمرہ عود",
        fieldGroup: "fragrance",
        assetFolder: "oud",
      },
      {
        slug: "traditional-oud",
        name: "Traditional Oud",
        urduName: "روایتی عود",
        fieldGroup: "fragrance",
        assetFolder: "oud",
      },
      {
        slug: "premium-oud-oil",
        name: "Premium Oud Oil",
        urduName: "پریمیم عود آئل",
        fieldGroup: "fragrance",
        assetFolder: "oud",
      },
    ],
  },
  {
    key: "accessories",
    name: "Accessories",
    urduName: "لوازمات",
    subcategories: [
      {
        slug: "tasbeeh",
        name: "Tasbeeh",
        urduName: "تسبیح",
        fieldGroup: "tasbeeh",
        assetFolder: "tasbeeh",
      },
      {
        slug: "empty-bottles",
        name: "Empty Bottles",
        urduName: "خالی بوتلیں",
        fieldGroup: "bottle",
        assetFolder: "empty-bottles",
      },
    ],
  },
];

export function getMainCategoryForSubcategory(
  subSlug: string
): { mainKey: MainCategoryKey; sub: SubcategoryDef } {
  for (const main of CATALOG_HIERARCHY) {
    const found = main.subcategories.find((s) => s.slug === subSlug);
    if (found) return { mainKey: main.key, sub: found };
  }
  return {
    mainKey: "attars",
    sub: CATALOG_HIERARCHY[0].subcategories[0],
  };
}

export function getSubcategoriesForMain(mainKey: MainCategoryKey): SubcategoryDef[] {
  return CATALOG_HIERARCHY.find((m) => m.key === mainKey)?.subcategories || [];
}
