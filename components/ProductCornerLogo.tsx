import Image from "next/image";
import { BRAND } from "@/lib/brand";

interface ProductCornerLogoProps {
  size?: "sm" | "lg";
  hideOnHover?: boolean;
}

/**
 * Renders the brand emblem watermark in the bottom-right corner of product photos
 * with consistent spacing and contrast across light and dark backgrounds.
 */
export function ProductCornerLogo({
  size = "sm",
  hideOnHover = false,
}: ProductCornerLogoProps) {
  const boxClass =
    size === "lg"
      ? "bottom-3 right-3 w-10 h-10 sm:w-12 sm:h-12 p-1.5"
      : "bottom-2.5 right-2.5 w-7 h-7 sm:w-8 sm:h-8 p-1";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-10 ${boxClass} bg-ivory/85 backdrop-blur-[2px] border border-gold/35 rounded-sm shadow-sm transition-opacity duration-200 ${
        hideOnHover ? "group-hover:opacity-0" : ""
      }`}
    >
      <div className="relative w-full h-full">
        <Image
          src={BRAND.logoPath}
          alt=""
          fill
          sizes={size === "lg" ? "48px" : "32px"}
          quality={100}
          className="object-contain"
        />
      </div>
    </div>
  );
}
