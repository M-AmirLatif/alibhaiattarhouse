import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";
import { DeliveryReturnsContent } from "@/components/InfoPagesContent";

export const metadata: Metadata = {
  title: "Delivery & Returns",
  description: `Nationwide TCS shipping, Advance Payment policy, and packaging details at ${BRAND.name}.`,
};

export default function DeliveryReturnsPage() {
  return <DeliveryReturnsContent />;
}
