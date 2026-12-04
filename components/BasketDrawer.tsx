"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useBasket } from "@/context/BasketContext";
import { formatPrice } from "@/lib/format";
import { buildBasketOrderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export function BasketDrawer({ siteUrl }: { siteUrl: string }) {
  const {
    items,
    totalCount,
    fixedSubtotal,
    hasQuoteItems,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearBasket,
  } = useBasket();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const isEmpty = items.length === 0;
  const effectiveOrigin =
    typeof window !== "undefined" &&
    siteUrl.includes("localhost") &&
    !window.location.origin.includes("localhost")
      ? window.location.origin
      : siteUrl;

  const whatsappUrl = isEmpty
    ? "#"
    : buildWhatsAppUrl(buildBasketOrderMessage(items, effectiveOrigin));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Order basket"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close order basket"
        onClick={closeDrawer}
        className="fixed inset-0 bg-[#2D2420]/45 backdrop-blur-xs transition-opacity"
      />

      {/* Slide-over panel */}
      <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF6F0] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#E7DDD0] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#B35C5C]" aria-hidden="true" />
            <h2 className="font-serif text-lg font-semibold text-[#2D2420]">
              Your Order Basket ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close basket drawer"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#5E4E46] transition-colors hover:bg-[#F3ECE2] hover:text-[#2D2420]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {isEmpty ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F4E4E2] text-[#B35C5C]">
                <ShoppingBag className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-[#2D2420]">
                Your basket is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#5E4E46]">
                Add cozy handmade hats, mufflers, or baby sets to send them
                together in one WhatsApp message.
              </p>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#B35C5C] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9B4B4B]"
              >
                Browse the Shop
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-3.5 rounded-2xl border border-[#E7DDD0] bg-white p-3 shadow-xs"
                >
                  <Link
                    href={`/product/${item.slug}`}
                    onClick={closeDrawer}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F3ECE2]"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeDrawer}
                          className="line-clamp-1 font-serif text-sm font-semibold text-[#2D2420] hover:text-[#B35C5C]"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-[#5E4E46]">
                          Size: {item.size} &middot; {item.color}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.name} from basket`}
                        className="-mt-1 -mr-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#5E4E46] transition-colors hover:bg-[#F4E4E2] hover:text-[#9B4B4B]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-full border border-[#E7DDD0] bg-[#FAF6F0]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#2D2420] hover:bg-[#F3ECE2]"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="min-w-[24px] text-center text-xs font-semibold text-[#2D2420]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                          aria-label={`Increase quantity of ${item.name}`}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#2D2420] hover:bg-[#F3ECE2]"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <p className="text-sm font-bold text-[#2D2420]">
                        {item.price === null
                          ? "Price on request"
                          : formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-[#E7DDD0] bg-white p-5">
          {!isEmpty && (
            <div className="mb-4 space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#5E4E46]">Estimated Total</span>
                <span className="font-serif text-lg font-bold text-[#2D2420]">
                  {fixedSubtotal > 0 && hasQuoteItems
                    ? `${formatPrice(fixedSubtotal)} + quote`
                    : fixedSubtotal > 0
                      ? formatPrice(fixedSubtotal)
                      : "Confirmed on WhatsApp"}
                </span>
              </div>
              <p className="text-xs text-[#5E4E46]">
                Delivery charges &amp; crafting timeline are confirmed on
                WhatsApp. No online payment required.
              </p>
            </div>
          )}

          {isEmpty ? (
            <button
              type="button"
              disabled
              className="inline-flex min-h-[48px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-[#E7DDD0] px-6 py-3 text-sm font-semibold text-[#5E4E46]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send order on WhatsApp</span>
            </button>
          ) : (
            <div className="space-y-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#1E7D46] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#176638]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send order on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={clearBasket}
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full text-xs font-medium text-[#5E4E46] transition-colors hover:bg-[#F3ECE2] hover:text-[#2D2420]"
              >
                Clear basket
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
