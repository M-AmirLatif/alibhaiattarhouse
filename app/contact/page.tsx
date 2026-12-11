import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";
import { ContactContent } from "@/components/InfoPagesContent";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Visit ${BRAND.name} at ${BRAND.fullAddress} or message us on WhatsApp at ${BRAND.phoneDisplay}.`,
};

export default function ContactPage() {
  return <ContactContent />;
}
