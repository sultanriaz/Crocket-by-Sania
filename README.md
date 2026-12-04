# Crochet by Sania — Handmade Crochet Catalogue

A mobile-first, statically generated (SSG) storefront catalogue for **Crochet by Sania**, built with Next.js (App Router), TypeScript, and Tailwind CSS. All orders flow directly through prefilled WhatsApp messages—no database, backend, or online payment gateway required.

---

## Run Locally

### Prerequisites
- Node.js `>=20`
- npm

### Commands

```bash
# 1. Install dependencies
npm install

# 2. Optional: copy environment example
cp .env.example .env.local

# 3. Start local development server
npm run dev

# 4. Run lint & production build
npm run lint
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Replace Images with Real Photos & Add a New Product in 2 Minutes

### 1. Replace placeholder product photos
All product images live in `public/products/`.
1. Save your real product photo (`.jpg`, `.webp`, or `.png`—e.g. `cloud-pom-beanie.jpg`, ideally portrait `4:5` or `8:9` aspect ratio and compressed under ~250 KB) inside `public/products/`.
2. Open `data/products.ts` and update that product's `images` array:
   ```ts
   images: [
     "/products/cloud-pom-beanie.jpg",
     "/products/cloud-pom-beanie-2.jpg",
   ],
   ```
3. You can also replace `public/hero-crochet.jpg` and `public/about-yarn.jpg` with your own studio photos and update their paths in `app/page.tsx` and `app/about/page.tsx` if filenames change.

### 2. Add a new product
Open `data/products.ts` and append an object to the `products` array:

```ts
{
  id: "prod-22",
  slug: "pebble-knit-cardigan", // unique URL slug -> /product/pebble-knit-cardigan
  name: "Pebble Knit Baby Cardigan",
  category: "winter-dresses", // hats | mufflers | winter-dresses | baby-sets | booties-mittens | blankets | gifts-custom
  price: 2800, // PKR number, or null for "Price on request"
  description: "Soft buttoned cardigan handmade with soft yarn.",
  sizes: ["0-3m", "3-6m", "6-12m", "1-2y"],
  colors: [
    { name: "Oat Cream", hex: "#EFE6D8" },
    { name: "Dusty Rose", hex: "#C87D7D" },
  ],
  images: ["/products/pebble-knit-cardigan.jpg"],
  featured: false,
  isNew: true,
  madeToOrder: true,
  careNote: "Hand wash gently in cool water and lay flat to dry.",
}
```

Because `/product/[slug]` uses `generateStaticParams`, the new product page and `/sitemap.xml` entry are generated automatically on the next build.

---

## Change the WhatsApp Number, Branding & Social Links

All store settings are centralized in `config/site.ts`:

- **WhatsApp number**: Update `whatsapp.display` (e.g. `"0335 6282066"`) and `whatsapp.international` (e.g. `"923356282066"`—country code without `+` or leading `0`).
- **Brand name & tagline**: Edit `brandName` and `tagline`.
- **Add more social links**: Add an entry to the `socials` array in `config/site.ts` (for example `{ id: "facebook", name: "Facebook", handle: "...", href: "...", icon: "facebook" }`) and map the icon in `components/SocialIcons.tsx` if needed.
- **Testimonials**: Add items to `siteConfig.testimonials` when real customer reviews are ready; the homepage section stays hidden while the array is empty.
- **About & FAQ placeholders**: Edit the maker's story in `app/about/page.tsx` and delivery/return FAQs in `app/how-to-order/page.tsx`.

---

## Deploy to Vercel (Step-by-Step)

1. **Push to GitHub**: Commit all files (including `package-lock.json`) and push the repository to GitHub.
2. **Import in Vercel**: Go to [vercel.com/new](https://vercel.com/new), click **Import** on your repository.
3. **Confirm Build Settings**:
   - **Framework Preset**: `Next.js` (auto-detected)
   - **Root Directory**: `.` (repository root—do not change)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)
4. **Optional Environment Variable**:
   - You do **not** need any secrets.
   - Optionally add `NEXT_PUBLIC_SITE_URL` (e.g. `https://crochetbysania.com`). If omitted, the site automatically falls back to `VERCEL_PROJECT_PRODUCTION_URL` in production and `http://localhost:3000` locally.
5. **Deploy**: Click **Deploy**.
6. **Add a Custom Domain (Optional)**: In Vercel Project Settings → **Domains**, add your custom domain and update DNS records as instructed. If you set `NEXT_PUBLIC_SITE_URL`, update it to match your custom domain and redeploy.

---

## Post-Deploy Checklist

- [ ] **WhatsApp links on the live URL**: Open a product page on your phone, choose size/color/quantity, tap **Order on WhatsApp**, and confirm the prefilled message opens with the live `https://...` product URL and clean formatting.
- [ ] **Order Basket**: Add 2 items to the basket, edit quantities, and tap **Send order on WhatsApp** to verify the combined list and PKR total.
- [ ] **Sitemap & Robots**: Visit `https://<your-domain>/sitemap.xml` and `https://<your-domain>/robots.txt`.
- [ ] **Open Graph Preview**: Paste your live URL into a link preview checker (or WhatsApp chat preview) to confirm the title, description, and preview image load cleanly.
- [ ] **404 Page**: Visit `https://<your-domain>/product/does-not-exist` and confirm the custom 404 page renders.
