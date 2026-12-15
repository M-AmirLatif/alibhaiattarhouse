"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { parseScentFamilies, type Product, type ScentFamily } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";

const SCENT_OPTIONS: { key: Exclude<ScentFamily, "">; label: string }[] = [
  { key: "floral", label: "Floral" },
  { key: "woody", label: "Woody" },
  { key: "musky", label: "Musky" },
  { key: "oud", label: "Oud" },
  { key: "sweet", label: "Sweet" },
  { key: "fresh", label: "Fresh" },
  { key: "citrus", label: "Citrus" },
  { key: "spicy", label: "Spicy" },
  { key: "oriental", label: "Oriental" },
  { key: "aromatic", label: "Aromatic" },
];

interface ScentQuizProps {
  products: Product[];
}

export function ScentQuiz({ products }: ScentQuizProps) {
  const taggedProducts = products.filter((p) => Boolean(p.scentFamily));
  const [selected, setSelected] = useState<Exclude<ScentFamily, "">>("oud");

  // Automatically hidden until at least one product has a scentFamily tag in data/products.json
  if (taggedProducts.length === 0) {
    return null;
  }

  const matches = taggedProducts
    .filter((p) => parseScentFamilies(p.scentFamily).includes(selected))
    .slice(0, 4);

  return (
    <section
      id="find-your-scent"
      className="py-16 sm:py-20 bg-alabaster border-y border-warm-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-gold-deep">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Scent Guide</span>
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl text-espresso font-semibold uppercase tracking-wide">
            Find Your Scent
          </h2>
          <p className="text-sm text-umber">
            Select a fragrance family below to explore matching attars and oud.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {SCENT_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setSelected(opt.key)}
              className={`px-5 py-2.5 text-xs uppercase tracking-[0.18em] border transition-colors ${
                selected === opt.key
                  ? "bg-espresso text-ivory border-espresso"
                  : "bg-ivory text-espresso border-warm-border hover:border-gold-deep"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {matches.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {matches.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-sm text-umber">
            No products tagged under this scent family yet.
          </p>
        )}
      </div>
    </section>
  );
}
