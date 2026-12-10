# Ali Bhai Attar House — E-Commerce Website

Traditional attar (concentrated perfume oil), oud, perfume, tasbeeh, and attar bottle storefront for **Ali Bhai Attar House** (Lahore Rd, Raiwind, Pakistan).

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> Note: `npm run dev` and `npm run build` automatically run `scripts/sync-assets.mjs`, which copies images from `assets/logo` and `assets/products` into `public/images/` with detected `.jpg` / `.png` extensions. Your original files in `assets/` are never modified or moved.

---

## How to Add or Edit Products

All product catalog data lives in `data/products.json`.

### Product Schema

```json
{
  "id": "attar-1",
  "slug": "attar-1",
  "name": "Attar 1",
  "urduName": "",
  "category": "attars",
  "price": 1500,
  "oldPrice": 2000,
  "images": ["/images/products/attars/attar1.jpg"],
  "sizes": [
    { "label": "3 ml", "price": 900, "oldPrice": null },
    { "label": "6 ml", "price": 1500, "oldPrice": 2000 },
    { "label": "12 ml", "price": 2800, "oldPrice": null }
  ],
  "scentFamily": "oud",
  "description": "Short product description.",
  "featured": true,
  "inStock": true
}
```

### Field Notes

- **`category`**: One of `"attars"`, `"oud"`, `"janan-perfumes"`, `"tasbeeh"`, `"empty-bottles"`.
- **`price` / `oldPrice`**: Numbers in PKR. Set `oldPrice` to a higher number to automatically show the **Sale** badge and **Save %** calculation; set to `null` when not on sale.
- **`urduName`**: Optional Urdu title (rendered with `Noto Nastaliq Urdu` in RTL). Leave `""` if not available.
- **`images`**: Paths under `/images/products/<category>/<filename>.<ext>`.
  - Place new raw photos in `assets/products/<category>/` and run `npm run sync-assets` (or `npm run build` / `npm run dev`).
  - Multiple images (e.g., `oud1.1.jpg`, `oud1.2.jpg`, `oud1.3.jpg`) automatically render as a gallery on Quick View and the Product Detail page.
- **`sizes`**: Optional array of `{ "label": "6 ml", "price": 1500 }`. Leave `[]` if the product has a single price.
- **`scentFamily`**: One of `"floral"`, `"woody"`, `"musky"`, `"oud"`, `"sweet"`, or `""`.
  - **Find Your Scent Quiz:** The "Find Your Scent" section and navigation link are hidden automatically when no products have a `scentFamily` tag, and turn on automatically as soon as at least one product in `data/products.json` has a `scentFamily` value.

---

## Updating the Logo or Store Details

- Open `lib/brand.ts`.
- To swap the temporary logo, place the new logo file in `assets/logo/` and update `BRAND.logoPath` in `lib/brand.ts` (for example, `"/images/logo/final-logo.png"`).
- Colors and typography tokens are defined once in `app/globals.css`.

---

## Deployment

### Vercel (Recommended)

1. Push this repository to GitHub / GitLab / Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Framework preset: **Next.js** (Build Command: `npm run build`).
4. Optional environment variable: `NEXT_PUBLIC_SITE_URL=https://your-domain.com` (used for `sitemap.xml` and `robots.txt`).
5. Deploy.

### Self-Hosted Node.js

```bash
npm install
npm run build
npm run start
```
