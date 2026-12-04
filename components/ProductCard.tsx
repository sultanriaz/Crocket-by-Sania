"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MessageCircle, Plus, Check } from "lucide-react";
import type { Product } from "@/types";
import { categories } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { buildQuickProductMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { useBasket } from "@/context/BasketContext";

interface ProductCardProps {
  product: Product;
  siteUrl: string;
}

export function ProductCard({ product, siteUrl }: ProductCardProps) {
  const { addItem, openDrawer } = useBasket();
  const [justAdded, setJustAdded] = React.useState(false);

  const categoryObj = categories.find((c) => c.slug === product.category);
  const productUrl = `${siteUrl.replace(/\/+$/, "")}/product/${product.slug}`;
  const whatsappUrl = buildWhatsAppUrl(
    buildQuickProductMessage(product, productUrl)
  );

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      product,
      size: product.sizes[0] ?? "Standard",
      color: product.colors[0]?.name ?? "Maker's Choice",
      quantity: 1,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
    openDrawer();
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7DDD0] bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B35C5C]/40 hover:shadow-md">
      {/* Tappable image & info link */}
      <Link
        href={`/product/${product.slug}`}
        className="flex flex-1 flex-col focus-visible:outline-none"
      >
        <div className="relative aspect-[8/9] w-full overflow-hidden bg-[#F3ECE2]">
          <Image
            src={product.images[0] ?? "/products/cloud-pom-beanie.jpg"}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {/* Badges */}
          <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
            {product.isNew && (
              <span className="rounded-full bg-[#F4D58D] px-2.5 py-1 text-[11px] font-bold tracking-wide text-[#2D2420] shadow-xs">
                New
              </span>
            )}
            {product.madeToOrder && (
              <span className="rounded-full bg-[#FAF6F0]/95 px-2.5 py-1 text-[11px] font-medium text-[#5E4E46] ring-1 ring-[#E7DDD0]">
                Made to Order
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4 pb-3">
          {categoryObj && (
            <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#55705A]">
              {categoryObj.shortName}
            </span>
          )}
          <h3 className="mt-1 font-serif text-base font-semibold leading-snug text-[#2D2420] transition-colors group-hover:text-[#B35C5C] sm:text-lg">
            {product.name}
          </h3>

          <div className="mt-auto flex items-center justify-between pt-3">
            <p className="text-sm font-bold text-[#2D2420] sm:text-base">
              {formatPrice(product.price)}
            </p>
            <div className="flex items-center gap-1" aria-hidden="true">
              {product.colors.slice(0, 3).map((c) => (
                <span
                  key={c.name}
                  className="h-3.5 w-3.5 rounded-full border border-[#2D2420]/15"
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          </div>
        </div>
      </Link>

      {/* Card actions */}
      <div className="flex items-center gap-2 border-t border-[#F3ECE2] px-4 py-3">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Order ${product.name} on WhatsApp`}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#1E7D46] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#176638] sm:text-sm"
        >
          <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Order on WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`Add ${product.name} to order basket`}
          title="Add to order basket"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E7DDD0] bg-[#FAF6F0] text-[#2D2420] transition-colors hover:border-[#B35C5C] hover:bg-[#F4E4E2] hover:text-[#9B4B4B]"
        >
          {justAdded ? (
            <Check className="h-4 w-4 text-[#1E7D46]" aria-hidden="true" />
          ) : (
            <Plus className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </article>
  );
}
