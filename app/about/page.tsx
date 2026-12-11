import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";
import { AboutContent } from "@/components/InfoPagesContent";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${BRAND.name} in Raiwind, Lahore — pure attars, oud, good packaging, and free samples with every order since ${BRAND.trustedSince}.`,
};

export default function AboutPage() {
  return <AboutContent />;
}
