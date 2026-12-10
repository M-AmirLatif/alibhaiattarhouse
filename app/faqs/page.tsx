import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";
import { BackButton } from "@/components/BackButton";

export const metadata: Metadata = {
  title: "FAQs",
  description: `Frequently asked questions about ordering, TCS delivery, Cash on Delivery, and free samples at ${BRAND.name}.`,
};

const FAQS = [
  {
    q: "How do I place an order?",
    a: "Add your desired items to the cart, open the Cart Drawer, enter your name, phone number, address, and city, and click 'Order via WhatsApp (Advance Payment)' — or tap 'Order on WhatsApp' directly on any product.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept 100% Full Advance Payment Only via online payment (JazzCash, Easypaisa, or Bank Transfer). Cash on Delivery (COD) is not available.",
  },
  {
    q: "How do you ship orders across Pakistan and what are the delivery charges?",
    a: `All nationwide orders are dispatched via ${BRAND.shipping} in secure packaging. Delivery charges are confirmed by city and parcel weight on WhatsApp before payment.`,
  },
  {
    q: "Do I get a free sample with my order?",
    a: `Yes — ${BRAND.freeSampleHighlight.toLowerCase()} so you can try additional scents.`,
  },
  {
    q: "Where is your physical shop located?",
    a: `You can visit us at ${BRAND.fullAddress}. We are ${BRAND.hours.toLowerCase()}.`,
  },
];

export default function FaqsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      <div>
        <BackButton fallbackHref="/" />
      </div>
      <div className="text-center space-y-3">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold-deep">Help Center</p>
        <h1 className="font-serif-display text-4xl sm:text-5xl text-espresso font-semibold uppercase tracking-wide">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="space-y-4">
        {FAQS.map((item) => (
          <div key={item.q} className="bg-alabaster border border-warm-border p-6 space-y-2">
            <h2 className="font-serif-display text-xl sm:text-2xl text-espresso font-semibold">
              {item.q}
            </h2>
            <p className="text-sm text-umber leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
