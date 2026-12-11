import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";
import { PrivacyTermsContent } from "@/components/InfoPagesContent";

export const metadata: Metadata = {
  title: "Privacy & Terms",
  description: `Privacy policy and terms of service for ${BRAND.name}.`,
};

export default function PrivacyTermsPage() {
  return <PrivacyTermsContent />;
}
