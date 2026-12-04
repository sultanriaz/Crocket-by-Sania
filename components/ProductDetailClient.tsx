"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import {
  Check,
  Info,
  MessageCircle,
  Minus,
  Plus,
  Ruler,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import clsx from "clsx";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/format";
import {
  buildCustomOrderMessage,
  buildDetailedProductMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";
import { useBasket } from "@/context/BasketContext";
import { siteConfig } from "@/config/site";

const ProductGallery = dynamic(
  () => import("@/components/ProductGallery").then((m) => m.ProductGallery),
  {
    loading: () => (
      <div className="aspect-square w-full animate-pulse rounded-3xl bg-[#F3ECE2] sm:aspect-[8/9]" />
    ),
  }
);

interface ProductDetailClientProps {
  product: Product;
  categoryName: string;
  siteUrl: string;
}

export function ProductDetailClient({
  product,
  categoryName,
  siteUrl,
}: ProductDetailClientProps) {
  const { addItem, openDrawer } = useBasket();
  const [selectedSize, setSelectedSize] = useState(
    product.sizes[0] ?? "Standard"
  );
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name ?? "Maker's Choice"
  );
  const [quantity, setQuantity] = useState(1);
  const [showSizeGuide, setShowSizeGuide] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const productUrl = `${siteUrl.replace(/\/+$/, "")}/product/${product.slug}`;

  const whatsappUrl = buildWhatsAppUrl(
    buildDetailedProductMessage({
      product,
      size: selectedSize,
      color: selectedColor,
      quantity,
      productUrl,
    })
  );

  const customOrderUrl = buildWhatsAppUrl(
    buildCustomOrderMessage(product.name)
  );

  const handleAddToBasket = () => {
    addItem({
      product,
      size: selectedSize,
      color: selectedColor,
      quantity,
    });
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
    openDrawer();
  };

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-12 lg:gap-12">
        {/* Left: Gallery */}
        <div className="lg:col-span-6">
          <ProductGallery images={product.images} productName={product.name} />
        </div>

        {/* Right: Product Info & Order Controls */}
        <div className="flex flex-col lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#E5ECE5] px-3 py-1 text-xs font-semibold text-[#445B48]">
              {categoryName}
            </span>
            {product.isNew && (
              <span className="rounded-full bg-[#F4D58D] px-3 py-1 text-xs font-bold text-[#2D2420]">
                New Arrival
              </span>
            )}
            {product.madeToOrder && (
              <span className="rounded-full border border-[#E7DDD0] bg-[#FAF6F0] px-3 py-1 text-xs font-medium text-[#5E4E46]">
                Made to Order
              </span>
            )}
          </div>

          <h1 className="mt-2.5 font-serif text-2xl font-semibold tracking-tight text-[#2D2420] sm:mt-3 sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-2 flex items-baseline gap-3 sm:mt-3">
            <p className="font-serif text-xl font-bold text-[#B35C5C] sm:text-2xl">
              {formatPrice(product.price)}
            </p>
            {product.price !== null && product.madeToOrder && (
              <span className="text-xs text-[#5E4E46]">
                (Handcrafted upon order)
              </span>
            )}
          </div>

          <p className="mt-4 text-base leading-relaxed text-[#5E4E46]">
            {product.description}
          </p>

          {/* Size Selector */}
          <div className="mt-6 border-t border-[#E7DDD0] pt-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[#2D2420]">
                Size:{" "}
                <span className="font-normal text-[#5E4E46]">
                  {selectedSize}
                </span>
              </span>
              <button
                type="button"
                onClick={() => setShowSizeGuide((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-[#B35C5C] hover:bg-[#F4E4E2]"
              >
                <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showSizeGuide ? "Hide Size Guide" : "Size Guide"}</span>
              </button>
            </div>

            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    aria-pressed={active}
                    className={clsx(
                      "min-h-[44px] rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                      active
                        ? "border-[#B35C5C] bg-[#B35C5C] text-white"
                        : "border-[#E7DDD0] bg-white text-[#2D2420] hover:border-[#B35C5C]/50 hover:bg-[#FAF6F0]"
                    )}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            {showSizeGuide && (
              <div className="mt-3 rounded-2xl border border-[#E7DDD0] bg-white p-4 text-xs leading-relaxed text-[#5E4E46]">
                <p className="font-semibold text-[#2D2420]">
                  General Baby &amp; Kids Sizing Guide (approximate)
                </p>
                <ul className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2">
                  <li>Newborn: 0–1 month (up to 3.5 kg)</li>
                  <li>0–3m: Head ~36–40 cm / Foot ~9 cm</li>
                  <li>3–6m: Head ~40–43 cm / Foot ~10 cm</li>
                  <li>6–12m: Head ~43–46 cm / Foot ~11.5 cm</li>
                  <li>1–2y: Head ~46–48 cm / Chest ~50 cm</li>
                  <li>Custom sizes: Share measurements on WhatsApp</li>
                </ul>
              </div>
            )}
          </div>

          {/* Color Selector */}
          <div className="mt-5">
            <span className="text-sm font-semibold text-[#2D2420]">
              Color:{" "}
              <span className="font-normal text-[#5E4E46]">
                {selectedColor}
              </span>
            </span>

            <div className="mt-2.5 flex flex-wrap gap-2.5">
              {product.colors.map((color) => {
                const active = selectedColor === color.name;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color.name)}
                    aria-pressed={active}
                    className={clsx(
                      "inline-flex min-h-[44px] items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-all",
                      active
                        ? "border-[#2D2420] bg-[#FAF6F0] ring-2 ring-[#B35C5C]/30"
                        : "border-[#E7DDD0] bg-white hover:border-[#2D2420]/40"
                    )}
                  >
                    <span
                      className="h-4 w-4 rounded-full border border-[#2D2420]/20"
                      style={{ backgroundColor: color.hex }}
                      aria-hidden="true"
                    />
                    <span className="text-[#2D2420]">{color.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity */}
          <div className="mt-5">
            <span className="text-sm font-semibold text-[#2D2420]">
              Quantity
            </span>
            <div className="mt-2 flex items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[#E7DDD0] bg-white p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#2D2420] hover:bg-[#F3ECE2]"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="min-w-[36px] text-center text-sm font-bold text-[#2D2420]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#2D2420] hover:bg-[#F3ECE2]"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              {product.price !== null && quantity > 1 && (
                <span className="text-sm font-medium text-[#5E4E46]">
                  Subtotal: {formatPrice(product.price * quantity)}
                </span>
              )}
            </div>
          </div>

          {/* Primary CTAs */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-full bg-[#1E7D46] px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#176638]"
            >
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span>Order on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleAddToBasket}
              className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-full border border-[#B35C5C] bg-[#F4E4E2]/65 px-6 py-3 text-base font-semibold text-[#9B4B4B] transition-colors hover:bg-[#F4E4E2]"
            >
              {addedFeedback ? (
                <>
                  <Check className="h-5 w-5" aria-hidden="true" />
                  <span>Added to Basket</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-5 w-5" aria-hidden="true" />
                  <span>Add to order</span>
                </>
              )}
            </button>
          </div>

          {/* Custom color/size prompt */}
          <div className="mt-4 flex flex-col items-start justify-between gap-2.5 rounded-2xl border border-[#E7DDD0] bg-[#FBF1D4]/45 px-4 py-3 text-xs sm:flex-row sm:items-center sm:text-sm">
            <span className="flex items-center gap-2 text-[#2D2420]">
              <Sparkles className="h-4 w-4 shrink-0 text-[#B35C5C]" aria-hidden="true" />
              <span>Want a different color or custom age size?</span>
            </span>
            <a
              href={customOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full border border-[#E6C9C6] bg-white px-4 py-2 text-xs font-semibold text-[#B35C5C] transition-colors hover:bg-[#F4E4E2] hover:text-[#9B4B4B]"
            >
              Custom request
            </a>
          </div>

          {/* Care & Delivery notes */}
          <div className="mt-6 space-y-3 rounded-2xl border border-[#E7DDD0] bg-white p-4 sm:p-5">
            <div className="flex gap-3">
              <Info
                className="mt-0.5 h-4 w-4 shrink-0 text-[#55705A]"
                aria-hidden="true"
              />
              <div>
                <h2 className="text-sm font-semibold text-[#2D2420]">
                  Yarn &amp; Care Instructions
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5E4E46] sm:text-sm">
                  Handmade with soft yarn. {product.careNote}
                </p>
              </div>
            </div>
            <div className="border-t border-[#F3ECE2] pt-3 text-xs leading-relaxed text-[#5E4E46]">
              <strong className="text-[#2D2420]">Delivery &amp; Timing:</strong>{" "}
              {siteConfig.deliveryNote}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom WhatsApp Bar */}
      <div className="fixed right-0 bottom-0 left-0 z-30 border-t border-[#E7DDD0] bg-[#FAF6F0]/95 px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
        <div className="flex items-center gap-2">
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-medium text-[#5E4E46]">
              {product.name}
            </p>
            <p className="truncate font-serif text-sm font-bold text-[#2D2420]">
              {formatPrice(product.price)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddToBasket}
            aria-label={`Add ${product.name} to basket`}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#B35C5C] bg-[#F4E4E2]/70 text-[#9B4B4B]"
          >
            {addedFeedback ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Order ${product.name} on WhatsApp`}
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#1E7D46] px-3.5 py-2 text-xs font-semibold text-white shadow-sm min-[390px]:px-4 min-[390px]:text-sm"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="min-[390px]:hidden">WhatsApp</span>
            <span className="hidden min-[390px]:inline">Order on WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
