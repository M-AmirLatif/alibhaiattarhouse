import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { BackButton } from "@/components/BackButton";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Visit ${BRAND.name} at ${BRAND.fullAddress} or message us on WhatsApp at ${BRAND.phoneDisplay}.`,
};

export default function ContactPage() {
  const mapQuery = encodeURIComponent("Ali Bhai Attar House Lahore Rd Raiwind Pakistan 764G+F2");
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      <div>
        <BackButton fallbackHref="/" />
      </div>
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold-deep">Visit or Message</p>
        <h1 className="font-serif-display text-4xl sm:text-5xl text-espresso font-semibold uppercase tracking-wide">
          Contact Us
        </h1>
        <p className="text-sm text-umber">
          We welcome walk-in visitors in Raiwind and nationwide orders via WhatsApp.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-alabaster border border-warm-border p-8 space-y-6">
          <div className="flex items-start gap-4">
            <MapPin className="w-5 h-5 text-gold-deep shrink-0 mt-0.5" />
            <div>
              <h2 className="text-xs uppercase tracking-[0.18em] font-semibold text-espresso">
                Store Address
              </h2>
              <p className="text-sm text-umber mt-1">{BRAND.fullAddress}</p>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-xs text-gold-deep underline underline-offset-4 hover:text-espresso"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Phone className="w-5 h-5 text-gold-deep shrink-0 mt-0.5" />
            <div>
              <h2 className="text-xs uppercase tracking-[0.18em] font-semibold text-espresso">
                Phone &amp; WhatsApp
              </h2>
              <p className="text-sm text-umber mt-1">{BRAND.phoneDisplay}</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Clock className="w-5 h-5 text-gold-deep shrink-0 mt-0.5" />
            <div>
              <h2 className="text-xs uppercase tracking-[0.18em] font-semibold text-espresso">
                Opening Hours
              </h2>
              <p className="text-sm text-umber mt-1">{BRAND.hours}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-warm-border">
            <a
              href={`https://wa.me/${BRAND.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 bg-[#1e7e48] hover:bg-[#166337] text-white text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="bg-sand border border-warm-border min-h-[340px] overflow-hidden">
          <iframe
            title="Ali Bhai Attar House Raiwind Location"
            src={`https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
            className="w-full h-full min-h-[340px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </div>
  );
}
