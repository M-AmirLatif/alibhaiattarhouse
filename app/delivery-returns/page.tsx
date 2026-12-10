import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";
import { BackButton } from "@/components/BackButton";

export const metadata: Metadata = {
  title: "Delivery & Returns",
  description: `Nationwide TCS shipping, Cash on Delivery, and packaging details at ${BRAND.name}.`,
};

export default function DeliveryReturnsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      <div>
        <BackButton fallbackHref="/" />
      </div>
      <div className="text-center space-y-3">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold-deep">Shipping Policy</p>
        <h1 className="font-serif-display text-4xl sm:text-5xl text-espresso font-semibold uppercase tracking-wide">
          Delivery &amp; Returns
        </h1>
      </div>

      <div className="bg-alabaster border border-warm-border p-8 space-y-6 text-sm text-umber leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-serif-display text-2xl text-espresso font-semibold">
            TCS Nationwide Delivery &amp; Charges
          </h2>
          <p>
            We deliver across Pakistan using TCS Courier. Delivery charges depend on your city
            and parcel weight and are confirmed directly on WhatsApp before you make payment. Every
            parcel is packed carefully to protect glass bottles and attar vials during transit.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif-display text-2xl text-espresso font-semibold">
            Full Advance Payment Only (No COD)
          </h2>
          <p>
            We do not offer Cash on Delivery (COD). All orders require 100% full advance payment via
            JazzCash, Easypaisa, or Bank Transfer. Account details are shared on WhatsApp
            ({BRAND.phoneDisplay}) to confirm your order before TCS dispatch.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif-display text-2xl text-espresso font-semibold">
            Damaged or Incorrect Items
          </h2>
          <p>
            If your parcel arrives damaged or with an incorrect item, please contact us immediately
            on WhatsApp at {BRAND.phoneDisplay} with a photo of the parcel so we can assist you
            promptly.
          </p>
        </section>
      </div>
    </div>
  );
}
