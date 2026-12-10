import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const runtime = "nodejs";
export const alt = "Ali Bhai Attar House — Pure Attars & Traditional Oud";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

function getLogoDataUrl(): string | null {
  const candidates = [
    path.join(process.cwd(), "public", "images", "logo", "logo-3.png"),
    path.join(process.cwd(), "assets", "logo", "logo-3.png"),
  ];
  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) {
      const base64 = fs.readFileSync(filePath).toString("base64");
      return `data:image/png;base64,${base64}`;
    }
  }
  return null;
}

export default async function OpenGraphImage() {
  const logoSrc = getLogoDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #1A130D 0%, #261C13 55%, #1A130D 100%)",
          color: "#F7F1E5",
          padding: "36px",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Outer Gold Frame */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            border: "2px solid #B88E4A",
            padding: "44px 52px",
          }}
        >
          {/* Top Tagline */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: "18px",
              letterSpacing: "5px",
              color: "#D4AF6A",
              textTransform: "uppercase",
              fontFamily: "sans-serif",
            }}
          >
            <span>Lahore Rd, Raiwind • Trusted Since 2024</span>
            <span>4.4 ★ Google Reviews</span>
          </div>

          {/* Center Brand Block */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "44px",
            }}
          >
            {logoSrc && (
              <div
                style={{
                  display: "flex",
                  width: "210px",
                  height: "210px",
                  borderRadius: "9999px",
                  overflow: "hidden",
                  border: "4px solid #B88E4A",
                  backgroundColor: "#F7F1E5",
                  flexShrink: 0,
                }}
              >
                <img
                  src={logoSrc}
                  alt="Ali Bhai Attar House"
                  width={210}
                  height={210}
                  style={{ objectFit: "cover" }}
                />
              </div>
            )}

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "14px",
              }}
            >
              <div
                style={{
                  fontSize: "62px",
                  fontWeight: 700,
                  letterSpacing: "3px",
                  lineHeight: 1.08,
                  color: "#FBF8F1",
                }}
              >
                ALI BHAI ATTAR HOUSE
              </div>
              <div
                style={{
                  fontSize: "28px",
                  color: "#D4AF6A",
                  letterSpacing: "2px",
                }}
              >
                Pure Attars • Traditional Oud • Perfumes • Tasbeeh
              </div>
              <div
                style={{
                  fontSize: "20px",
                  color: "#DFD2BC",
                  fontFamily: "sans-serif",
                  marginTop: "6px",
                }}
              >
                Original fragrances at reasonable prices — delivered nationwide via TCS.
              </div>
            </div>
          </div>

          {/* Bottom Trust Strip */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: "1px solid rgba(184, 142, 74, 0.45)",
              paddingTop: "22px",
              fontSize: "17px",
              letterSpacing: "3px",
              color: "#F7F1E5",
              textTransform: "uppercase",
              fontFamily: "sans-serif",
            }}
          >
            <span>Free Sample With Every Order</span>
            <span style={{ color: "#B88E4A" }}>•</span>
            <span>Cash on Delivery</span>
            <span style={{ color: "#B88E4A" }}>•</span>
            <span>+92 310 1413887</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
