import type { SocialLink, Testimonial } from "@/types";

function normalizeUrl(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (!trimmed) return "http://localhost:3000";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  const protocol = trimmed.startsWith("localhost") ? "http://" : "https://";
  return `${protocol}${trimmed}`;
}

/**
 * Resolves the canonical site URL in priority order:
 * 1. NEXT_PUBLIC_SITE_URL
 * 2. VERCEL_PROJECT_PRODUCTION_URL (automatically set on Vercel)
 * 3. http://localhost:3000
 */
export function getSiteUrl(): string {
  const publicUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (publicUrl && publicUrl.trim().length > 0) {
    return normalizeUrl(publicUrl);
  }

  const vercelProdUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProdUrl && vercelProdUrl.trim().length > 0) {
    return normalizeUrl(vercelProdUrl);
  }

  return "http://localhost:3000";
}

export const siteConfig = {
  brandName: "Crochet by Sania",
  shortBrand: "Crochet by Sania",
  tagline: "Soft, hand-knitted & crocheted warmth made stitch by stitch.",
  description:
    "Handmade crochet and knitted baby hats, mufflers, winter dresses, baby sets, booties, blankets, and custom gifts crafted with soft yarn.",
  whatsapp: {
    display: "0335 6282066",
    international: "923356282066",
    responseNote:
      "Usually replies within a few hours on WhatsApp (10:00 AM – 9:00 PM PKT).",
  },
  socials: [
    {
      id: "instagram",
      name: "Instagram",
      handle: "@crochetbysania",
      href: "https://www.instagram.com/crochetbysania?knvt=ZmJoOXRiczFqMnM=",
      icon: "instagram",
    },
  ] satisfies SocialLink[],
  developer: {
    label: "DEVELOPER",
    href: "https://portfolio-cms-ten-beige.vercel.app/",
  },
  currency: {
    code: "PKR",
    symbol: "Rs.",
    locale: "en-PK",
  },
  deliveryNote:
    "Nationwide delivery across Pakistan via tracked courier (typically 2–4 working days after dispatch). Delivery charges are confirmed on WhatsApp.",
  madeToOrderNote:
    "Ready-to-ship pieces dispatch in 1–2 working days. Made-to-order dresses, blankets, and custom sets take 5–10 days to handcraft, confirmed on WhatsApp.",
  testimonials: [
    {
      id: "rev-1",
      author: "Ayesha K.",
      location: "Lahore",
      quote:
        "Ordered the Rosebud 3-piece baby set for my niece—the yarn is super soft and the dusty rose shade looked even prettier in person. Arrived neatly wrapped!",
      item: "Rosebud 3-Piece Baby Set",
    },
    {
      id: "rev-2",
      author: "Hina M.",
      location: "Islamabad",
      quote:
        "Sania customized the Blossom Yoke winter dress in oatmeal cream for my daughter's first birthday. The sizing was spot on and communication on WhatsApp was effortless.",
      item: "Blossom Yoke Winter Dress",
    },
    {
      id: "rev-3",
      author: "Zainab R.",
      location: "Karachi",
      quote:
        "The ribbed stay-on booties are the only pair my baby doesn't kick off. Already ordered a second pair and a matching keyhole muffler.",
      item: "Cuffed Rib Stay-On Booties",
    },
  ] satisfies Testimonial[],
} as const;
