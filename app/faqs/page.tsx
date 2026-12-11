import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";
import { FaqsContent } from "@/components/InfoPagesContent";

export const metadata: Metadata = {
  title: "FAQs",
  description: `Frequently asked questions about ordering, TCS delivery, Advance Payment, and free samples at ${BRAND.name}.`,
};

export default function FaqsPage() {
  return <FaqsContent />;
}
