import Link from "next/link";
import Image from "next/image";
import { BRAND, CATEGORIES } from "@/lib/brand";

export function Footer() {
  return (
    <footer className="bg-espresso text-ivory border-t border-gold/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-full overflow-hidden border border-gold/40 bg-ivory shrink-0">
                <Image
                  src={BRAND.logoPath}
                  alt={BRAND.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-serif-display text-lg tracking-[0.18em] uppercase font-semibold">
                  {BRAND.shortName}
                </p>
                <p className="text-[10px] tracking-[0.28em] text-gold-light uppercase">
                  {BRAND.subtitle}
                </p>
              </div>
            </div>
            <p className="text-xs text-ivory/80 leading-relaxed">
              {BRAND.tagline}. Trusted by customers since {BRAND.trustedSince}.
            </p>
            <div className="text-xs text-ivory/75 space-y-1.5 pt-1">
              <p>
                <span className="text-gold-light">Address:</span> {BRAND.fullAddress}
              </p>
              <p>
                <span className="text-gold-light">WhatsApp / Call:</span>{" "}
                <a
                  href={`https://wa.me/${BRAND.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-light underline underline-offset-4"
                >
                  {BRAND.phoneDisplay}
                </a>
              </p>
              <p>
                <span className="text-gold-light">Hours:</span> {BRAND.hours}
              </p>
            </div>
          </div>

          {/* Collections */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-gold-light font-semibold mb-4">
              Collections
            </h3>
            <ul className="space-y-2.5 text-xs text-ivory/80">
              <li>
                <Link href="/shop" className="hover:text-gold-light transition-colors">
                  Shop All Products
                </Link>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/collections/${cat.slug}`}
                    className="hover:text-gold-light transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-gold-light font-semibold mb-4">
              Customer Care
            </h3>
            <ul className="space-y-2.5 text-xs text-ivory/80">
              <li>
                <Link href="/delivery-returns" className="hover:text-gold-light transition-colors">
                  Delivery &amp; Returns
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="hover:text-gold-light transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-light transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold-light transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/privacy-terms" className="hover:text-gold-light transition-colors">
                  Privacy &amp; Terms
                </Link>
              </li>
            </ul>
          </div>

          {/* Order via WhatsApp / Updates */}
          <div>
            <h3 className="text-xs uppercase tracking-[0.2em] text-gold-light font-semibold mb-4">
              Order &amp; Updates
            </h3>
            <p className="text-xs text-ivory/80 leading-relaxed mb-4">
              {BRAND.freeSampleHighlight}. {BRAND.shipping} with {BRAND.paymentMethod}.
            </p>
            <a
              href={`https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(
                "Assalam-o-Alaikum, I would like to inquire about attars from Ali Bhai Attar House."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full px-4 py-2.5 border border-gold text-gold-light hover:bg-gold hover:text-espresso text-xs uppercase tracking-[0.18em] transition-colors"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 pb-12 sm:pb-2 sm:pr-32 border-t border-ivory/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-ivory/65">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 border border-ivory/25 text-ivory/85 uppercase tracking-wider text-[10px]">
              Cash on Delivery
            </span>
            <span className="px-2.5 py-1 border border-ivory/25 text-ivory/85 uppercase tracking-wider text-[10px]">
              TCS Nationwide
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
