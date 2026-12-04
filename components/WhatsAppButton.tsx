"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import clsx from "clsx";
import { buildGeneralInquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

interface WhatsAppButtonProps {
  message?: string;
  href?: string;
  label?: string;
  mobileLabel?: string;
  variant?: "primary" | "secondary" | "soft" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  className?: string;
  ariaLabel?: string;
}

export function WhatsAppButton({
  message,
  href,
  label = "Order on WhatsApp",
  mobileLabel,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
  ariaLabel,
}: WhatsAppButtonProps) {
  const targetUrl =
    href ?? buildWhatsAppUrl(message ?? buildGeneralInquiryMessage());

  const variantClasses = {
    primary:
      "bg-[#1E7D46] text-white hover:bg-[#176638] shadow-sm hover:shadow",
    secondary:
      "bg-[#B35C5C] text-white hover:bg-[#9B4B4B] shadow-sm hover:shadow",
    soft: "bg-[#E5ECE5] text-[#2D2420] hover:bg-[#D7E3D7] border border-[#C6D6C7]",
    ghost:
      "border border-[#1E7D46]/35 bg-white text-[#1E7D46] hover:bg-[#E5ECE5]/50",
  }[variant];

  const sizeClasses = {
    sm: "min-h-[44px] px-4 py-2 text-xs sm:text-sm",
    md: "min-h-[44px] px-5 py-2.5 text-sm",
    lg: "min-h-[48px] px-6 py-3 text-base",
  }[size];

  return (
    <a
      href={targetUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? label}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200",
        variantClasses,
        sizeClasses,
        fullWidth && "w-full",
        className
      )}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      {mobileLabel ? (
        <>
          <span className="sm:hidden">{mobileLabel}</span>
          <span className="hidden sm:inline">{label}</span>
        </>
      ) : (
        <span>{label}</span>
      )}
    </a>
  );
}

/**
 * Floating bottom-right WhatsApp button.
 * Hidden on mobile product detail pages (< md) where the sticky bottom bar already provides WhatsApp ordering.
 */
export function FloatingWhatsApp() {
  const pathname = usePathname();
  const isProductPage = pathname.startsWith("/product/");
  const url = buildWhatsAppUrl(buildGeneralInquiryMessage());

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Crochet by Sania on WhatsApp"
      className={clsx(
        "fixed right-3.5 z-30 h-12 w-12 items-center justify-center rounded-full bg-[#1E7D46] text-white shadow-lg ring-4 ring-[#FAF6F0]/90 transition-transform duration-200 hover:scale-105 hover:bg-[#176638] sm:right-6 sm:bottom-6 sm:h-14 sm:w-auto sm:gap-2.5 sm:px-5",
        isProductPage
          ? "hidden md:inline-flex"
          : "bottom-[calc(0.875rem+env(safe-area-inset-bottom))] inline-flex"
      )}
    >
      <MessageCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
      <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
    </a>
  );
}
