"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { BackButton } from "@/components/BackButton";
import { useLanguage } from "@/components/LanguageContext";

export function AboutContent() {
  const { lang } = useLanguage();
  const isUr = lang === "ur";

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-14">
      <div>
        <BackButton fallbackHref="/" label={isUr ? "واپس" : "Back"} />
      </div>
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold-deep">
          {isUr ? `${BRAND.trustedSince} سے قابلِ اعتماد` : `Trusted Since ${BRAND.trustedSince}`}
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl text-espresso font-semibold uppercase tracking-wide">
          {isUr ? `${BRAND.urduName} کے بارے میں` : `About ${BRAND.name}`}
        </h1>
        <p className="text-sm sm:text-base text-umber leading-relaxed">
          {isUr
            ? "لاہور روڈ، رائیونڈ میں واقع ایک روایتی عطر اور پرفیوم ہاؤس — مناسب قیمتوں، خالص خوشبوؤں اور بہترین کسٹمر سروس کے لیے معروف۔"
            : `A traditional attar and perfume house on ${BRAND.address}, built on honest pricing, original fragrances, and attentive customer care.`}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="relative h-[380px] sm:h-[440px]">
          <div className="absolute left-0 bottom-0 w-[62%] h-[78%] border border-warm-border shadow-md overflow-hidden bg-sand">
            <Image
              src="/images/products/attars/attar1.jpg"
              alt="Pure attar bottle"
              fill
              quality={95}
              sizes="(max-width: 1024px) 60vw, 350px"
              className="object-cover"
            />
          </div>
          <div className="absolute right-0 top-0 w-[56%] h-[74%] border-4 border-ivory shadow-xl overflow-hidden bg-sand">
            <Image
              src="/images/products/oud/oud3.1.jpg"
              alt="Oud collection"
              fill
              quality={95}
              sizes="(max-width: 1024px) 55vw, 320px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="space-y-5 bg-alabaster border border-warm-border p-8 sm:p-10">
          <h2 className="font-serif-display text-3xl text-espresso font-semibold">
            {isUr ? "ہمارا عہد" : "Our Promise"}
          </h2>
          <ul className="space-y-3 text-sm text-umber leading-relaxed list-disc pl-5">
            {isUr ? (
              <>
                <li>مناسب قیمتوں پر اصل اور خالص مصنوعات</li>
                <li>ہر آرڈر کے ساتھ مفت سیمپل</li>
                <li>محفوظ اور معیاری پیکجنگ</li>
                <li>خوشبو منتخب کرنے میں دوستانہ رہنمائی</li>
                <li>ایڈوانس ادائیگی کے ساتھ ملک بھر میں ٹی سی ایس ڈیلیوری</li>
              </>
            ) : (
              <>
                <li>Original products at reasonable prices</li>
                <li>Free samples included with every order</li>
                <li>Careful, secure packaging for safe nationwide transit</li>
                <li>Friendly owner guidance to help you choose</li>
                <li>Nationwide TCS shipping with Advance Payment</li>
              </>
            )}
          </ul>
          <div className="pt-3">
            <Link
              href="/shop"
              className="inline-block px-7 py-3 bg-espresso text-ivory hover:bg-gold-deep text-xs uppercase tracking-[0.2em] transition-colors"
            >
              {isUr ? "تمام مصنوعات دیکھیں" : "Explore Our Collection"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactContent() {
  const { lang } = useLanguage();
  const isUr = lang === "ur";
  const mapQuery = encodeURIComponent("Ali Bhai Attar House Lahore Rd Raiwind Pakistan 764G+F2");
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      <div>
        <BackButton fallbackHref="/" label={isUr ? "واپس" : "Back"} />
      </div>
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold-deep">
          {isUr ? "دکان یا واٹس ایپ" : "Visit or Message"}
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl text-espresso font-semibold uppercase tracking-wide">
          {isUr ? "رابطہ کریں" : "Contact Us"}
        </h1>
        <p className="text-sm text-umber">
          {isUr
            ? "رائیونڈ میں ہماری دکان پر تشریف لائیں یا واٹس ایپ پر ملک بھر سے آرڈر کریں۔"
            : "We welcome walk-in visitors in Raiwind and nationwide orders via WhatsApp."}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-alabaster border border-warm-border p-8 space-y-6">
          <div className="flex items-start gap-4">
            <MapPin className="w-5 h-5 text-gold-deep shrink-0 mt-0.5" />
            <div>
              <h2 className="text-xs uppercase tracking-[0.18em] font-semibold text-espresso">
                {isUr ? "دکان کا پتہ" : "Store Address"}
              </h2>
              <p className="text-sm text-umber mt-1">{BRAND.fullAddress}</p>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-2 text-xs text-gold-deep underline underline-offset-4 hover:text-espresso"
              >
                {isUr ? "گوگل میپس پر دیکھیں ←" : "Open in Google Maps →"}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Phone className="w-5 h-5 text-gold-deep shrink-0 mt-0.5" />
            <div>
              <h2 className="text-xs uppercase tracking-[0.18em] font-semibold text-espresso">
                {isUr ? "فون اور واٹس ایپ" : "Phone & WhatsApp"}
              </h2>
              <p className="text-sm text-umber mt-1" dir="ltr">
                {BRAND.phoneDisplay}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <Clock className="w-5 h-5 text-gold-deep shrink-0 mt-0.5" />
            <div>
              <h2 className="text-xs uppercase tracking-[0.18em] font-semibold text-espresso">
                {isUr ? "اوقاتِ کار" : "Opening Hours"}
              </h2>
              <p className="text-sm text-umber mt-1">
                {isUr ? "روزانہ کھلی ہے، رات 11 بجے بند ہوتی ہے" : BRAND.hours}
              </p>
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
              <span>{isUr ? "واٹس ایپ پر بات کریں" : "Chat on WhatsApp"}</span>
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

export function FaqsContent() {
  const { lang } = useLanguage();
  const isUr = lang === "ur";

  const faqs = isUr
    ? [
        {
          q: "میں آرڈر کیسے کروں؟",
          a: "اپنی پسندیدہ مصنوعات کارٹ میں شامل کریں، کارٹ کھول کر نام، فون نمبر، پتہ اور شہر درج کریں اور 'واٹس ایپ پر آرڈر کریں' پر کلک کریں — یا کسی بھی پروڈکٹ پر براہِ راست 'واٹس ایپ پر آرڈر کریں' دبائیں۔",
        },
        {
          q: "ادائیگی کا طریقہ کیا ہے؟",
          a: "ہم صرف 100% مکمل ایڈوانس ادائیگی (جاز کیش، ایزی پیسہ، یا بینک ٹرانسفر) قبول کرتے ہیں۔ کیش آن ڈیلیوری (COD) دستیاب نہیں ہے۔",
        },
        {
          q: "پاکستان بھر میں ڈیلیوری کیسے ہوتی ہے اور چارجز کیا ہیں؟",
          a: "تمام آرڈرز محفوظ پیکجنگ میں ٹی سی ایس کوریئر کے ذریعے بھیجے جاتے ہیں۔ ڈیلیوری چارجز شہر اور وزن کے مطابق ادائیگی سے پہلے واٹس ایپ پر بتائے جاتے ہیں۔",
        },
        {
          q: "کیا ہر آرڈر کے ساتھ مفت سیمپل ملتا ہے؟",
          a: "جی ہاں، ہر آرڈر کے ساتھ مفت سیمپل شامل کیا جاتا ہے۔",
        },
        {
          q: "آپ کی دکان کہاں واقع ہے؟",
          a: `${BRAND.fullAddress} — روزانہ کھلی ہے، رات 11 بجے بند ہوتی ہے۔`,
        },
      ]
    : [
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

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      <div>
        <BackButton fallbackHref="/" label={isUr ? "واپس" : "Back"} />
      </div>
      <div className="text-center space-y-3">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold-deep">
          {isUr ? "مدد مرکز" : "Help Center"}
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl text-espresso font-semibold uppercase tracking-wide">
          {isUr ? "اکثر پوچھے گئے سوالات" : "Frequently Asked Questions"}
        </h1>
      </div>

      <div className="space-y-4">
        {faqs.map((item) => (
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

export function DeliveryReturnsContent() {
  const { lang } = useLanguage();
  const isUr = lang === "ur";

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      <div>
        <BackButton fallbackHref="/" label={isUr ? "واپس" : "Back"} />
      </div>
      <div className="text-center space-y-3">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold-deep">
          {isUr ? "شپنگ پالیسی" : "Shipping Policy"}
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl text-espresso font-semibold uppercase tracking-wide">
          {isUr ? "ڈیلیوری اور واپسی" : "Delivery & Returns"}
        </h1>
      </div>

      <div className="bg-alabaster border border-warm-border p-8 space-y-6 text-sm text-umber leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-serif-display text-2xl text-espresso font-semibold">
            {isUr ? "ملک بھر میں ٹی سی ایس ڈیلیوری اور چارجز" : "TCS Nationwide Delivery & Charges"}
          </h2>
          <p>
            {isUr
              ? "ہم پاکستان بھر میں ٹی سی ایس کوریئر کے ذریعے ڈیلیوری کرتے ہیں۔ ڈیلیوری چارجز شہر اور پارسل کے وزن کے مطابق واٹس ایپ پر ادائیگی سے پہلے کنفرم کیے جاتے ہیں۔ شیشے کی بوتلوں کی حفاظت کے لیے ہر پارسل خصوصی احتیاط سے پیک کیا جاتا ہے۔"
              : "We deliver across Pakistan using TCS Courier. Delivery charges depend on your city and parcel weight and are confirmed directly on WhatsApp before you make payment. Every parcel is packed carefully to protect glass bottles and attar vials during transit."}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif-display text-2xl text-espresso font-semibold">
            {isUr ? "صرف مکمل ایڈوانس ادائیگی (COD دستیاب نہیں)" : "Full Advance Payment Only (No COD)"}
          </h2>
          <p>
            {isUr
              ? `ہم کیش آن ڈیلیوری (COD) کی سہولت نہیں دیتے۔ تمام آرڈرز کے لیے جاز کیش، ایزی پیسہ یا بینک ٹرانسفر کے ذریعے 100% مکمل ایڈوانس ادائیگی ضروری ہے۔ اکاؤنٹ کی تفصیلات واٹس ایپ (${BRAND.phoneDisplay}) پر فراہم کی جاتی ہیں۔`
              : `We do not offer Cash on Delivery (COD). All orders require 100% full advance payment via JazzCash, Easypaisa, or Bank Transfer. Account details are shared on WhatsApp (${BRAND.phoneDisplay}) to confirm your order before TCS dispatch.`}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif-display text-2xl text-espresso font-semibold">
            {isUr ? "خراب یا غلط آئٹم" : "Damaged or Incorrect Items"}
          </h2>
          <p>
            {isUr
              ? `اگر آپ کا پارسل ٹوٹا ہوا یا غلط آئٹم کے ساتھ پہنچے تو فوراً پارسل کی تصویر کے ساتھ واٹس ایپ (${BRAND.phoneDisplay}) پر رابطہ کریں تاکہ ہم فوری مدد کر سکیں۔`
              : `If your parcel arrives damaged or with an incorrect item, please contact us immediately on WhatsApp at ${BRAND.phoneDisplay} with a photo of the parcel so we can assist you promptly.`}
          </p>
        </section>
      </div>
    </div>
  );
}

export function PrivacyTermsContent() {
  const { lang } = useLanguage();
  const isUr = lang === "ur";

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8">
      <div>
        <BackButton fallbackHref="/" label={isUr ? "واپس" : "Back"} />
      </div>
      <div className="text-center space-y-3">
        <p className="text-[11px] uppercase tracking-[0.24em] text-gold-deep">
          {isUr ? "پالیسیاں" : "Policies"}
        </p>
        <h1 className="font-serif-display text-4xl sm:text-5xl text-espresso font-semibold uppercase tracking-wide">
          {isUr ? "پرائیویسی اور شرائط" : "Privacy & Terms"}
        </h1>
      </div>

      <div className="bg-alabaster border border-warm-border p-8 space-y-6 text-sm text-umber leading-relaxed">
        <section className="space-y-2">
          <h2 className="font-serif-display text-2xl text-espresso font-semibold">
            {isUr ? "کسٹمر کی معلومات" : "Customer Information"}
          </h2>
          <p>
            {isUr
              ? "کارٹ میں درج کیا گیا آپ کا نام، فون نمبر، پتہ اور شہر صرف واٹس ایپ آرڈر میسج بنانے اور ٹی سی ایس ڈیلیوری کے انتظام کے لیے استعمال ہوتا ہے۔ ہم آپ کی معلومات تیسرے فریق کو فروخت یا شیئر نہیں کرتے۔"
              : "Your name, phone number, delivery address, and city entered in the Cart Drawer are used solely to compose your WhatsApp order message and arrange TCS nationwide delivery. We do not sell or share your personal details with third parties outside of courier fulfillment."}
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-serif-display text-2xl text-espresso font-semibold">
            {isUr ? "آرڈرز اور قیمتیں" : "Orders & Pricing"}
          </h2>
          <p>
            {isUr
              ? `تمام قیمتیں پاکستانی روپے (PKR) میں ہیں۔ واٹس ایپ کے ذریعے دیے گئے آرڈرز ڈسپیچ سے قبل ${BRAND.urduName} (${BRAND.phoneDisplay}) کے ساتھ کنفرم کیے جاتے ہیں۔`
              : `All prices are listed in Pakistani Rupees (PKR). Orders placed via WhatsApp are confirmed directly with ${BRAND.name} (${BRAND.phoneDisplay}) prior to dispatch.`}
          </p>
        </section>
      </div>
    </div>
  );
}
