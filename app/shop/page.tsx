import type { Metadata } from "next";
import { getSiteUrl, siteConfig } from "@/config/site";
import { categories, products } from "@/data/products";
import { ShopCatalog } from "@/components/ShopCatalog";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { buildCustomOrderMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Shop Handmade Crochet",
  description: `Browse all ${products.length} handmade crochet baby hats, mufflers, winter dresses, baby sets, booties, and blankets from ${siteConfig.brandName}.`,
  alternates: {
    canonical: "/shop",
  },
};

export default function ShopPage() {
  const siteUrl = getSiteUrl();

  return (
    <div className="mx-auto max-w-6xl px-4 pt-5 pb-24 sm:px-6 sm:py-14">
      <div className="mb-5 flex flex-col justify-between gap-3 border-b border-[#E7DDD0] pb-4 sm:mb-8 sm:flex-row sm:items-end sm:gap-4 sm:pb-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B35C5C] sm:text-xs">
            Full Catalogue
          </p>
          <h1 className="mt-0.5 font-serif text-2xl font-semibold text-[#2D2420] sm:mt-1 sm:text-4xl">
            Shop Handmade Crochet
          </h1>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#5E4E46] sm:mt-2 sm:text-base">
            Filter by category, search by item or color, and tap any piece to
            order on WhatsApp.
          </p>
        </div>

        <WhatsAppButton
          message={buildCustomOrderMessage()}
          label="Custom Order"
          variant="soft"
          size="sm"
          className="self-start sm:self-auto"
        />
      </div>

      <ShopCatalog
        products={products}
        categories={categories}
        siteUrl={siteUrl}
      />
    </div>
  );
}
