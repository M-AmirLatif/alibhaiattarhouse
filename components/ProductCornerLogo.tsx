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
      ? "top-3 left-3 w-11 h-11 sm:w-14 sm:h-14"
      : "top-2.5 left-2.5 w-8 h-8 sm:w-9 sm:h-9";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute z-10 ${boxClass} transition-opacity duration-200 ${
        hideOnHover ? "group-hover:opacity-0" : ""
      }`}
    >
      <div className="relative w-full h-full">
        <Image
          src={BRAND.logoPath}
          alt=""
          fill
          sizes={size === "lg" ? "56px" : "36px"}
          quality={100}
          className="object-contain drop-shadow-[0_1px_4px_rgba(255,255,255,0.75)]"
        />
      </div>
    </div>
  );
}
