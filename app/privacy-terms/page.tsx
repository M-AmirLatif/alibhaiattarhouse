import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";
import { BackButton } from "@/components/BackButton";

export const metadata: Metadata = {
  title: "Privacy & Terms",
  description: `Privacy policy and terms of service for ${BRAND.name}.`,
};

export default function PrivacyTermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      <div>
        <BackButton fallbackHref="/" />
      </div>
      <div className="text-center space-y-3">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold-deep">Policies</p>
        <h1 className="font-serif-display text-4xl sm:text-5xl text-espresso font-semibold uppercase tracking-wide">
          Privacy &amp; Terms
        </h1>
      </div>

      <div className="bg-alabaster border border-warm-border p-8 space-y-6 text-sm text-umber leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-serif-display text-2xl text-espresso font-semibold">
            Customer Information
          </h2>
          <p>
            Your name, phone number, delivery address, and city entered in the Cart Drawer are used
            solely to compose your WhatsApp order message and arrange TCS Cash on Delivery shipping.
            We do not sell or share your personal details with third parties outside of courier
            fulfillment.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif-display text-2xl text-espresso font-semibold">
            Orders &amp; Pricing
          </h2>
          <p>
            All prices are listed in Pakistani Rupees (PKR). Orders placed via WhatsApp are
            confirmed directly with {BRAND.name} ({BRAND.phoneDisplay}) prior to dispatch.
          </p>
        </section>
      </div>
    </div>
  );
}
