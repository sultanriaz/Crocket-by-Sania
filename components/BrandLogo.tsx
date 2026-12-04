import React from "react";
import clsx from "clsx";
import { siteConfig } from "@/config/site";

interface BrandLogoProps {
  size?: "sm" | "md" | "responsive";
  showSubtitle?: boolean;
  subtitleClassName?: string;
  className?: string;
}

/**
 * Custom handmade crochet boutique emblem + serif wordmark.
 */
export function BrandLogo({
  size = "md",
  showSubtitle = false,
  subtitleClassName,
  className,
}: BrandLogoProps) {
  const iconSizeClass = {
    sm: "h-8 w-8",
    md: "h-10 w-10 lg:h-11 lg:w-11",
    responsive: "h-7 w-7 sm:h-10 sm:w-10 lg:h-11 lg:w-11",
  }[size];

  const titleSizeClass = {
    sm: "text-[15px] sm:text-lg",
    md: "text-lg xl:text-xl",
    responsive: "text-[15px] sm:text-lg xl:text-xl",
  }[size];

  return (
    <span
      className={clsx(
        "inline-flex min-w-0 items-center",
        size === "md" ? "gap-2.5" : "gap-1.5 sm:gap-2.5",
        className
      )}
    >
      <svg
        viewBox="0 0 48 48"
        className={clsx(
          "shrink-0 transition-transform duration-300 group-hover:scale-105",
          iconSizeClass
        )}
        aria-hidden="true"
      >
        {/* Warm cream & dusty rose medallion */}
        <circle cx="24" cy="24" r="22.5" fill="#F4E4E2" stroke="#D9ABA7" strokeWidth="1.5" />
        {/* Delicate stitched inner ring */}
        <circle
          cx="24"
          cy="24"
          r="18.5"
          fill="none"
          stroke="#B35C5C"
          strokeOpacity="0.35"
          strokeWidth="1.2"
          strokeDasharray="2.5 3"
        />
        {/* Yarn ball loop motif */}
        <path
          d="M13 28.5 C16.5 22, 23 20.5, 29.5 24 C32.5 25.5, 34.5 28.5, 32.5 32 C30.5 35, 25 35.5, 20.5 33.5"
          fill="none"
          stroke="#55705A"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        {/* Stylized crochet hook crossing softly */}
        <path
          d="M15.5 32.5 L31 15.5 C32.3 14.1, 34.4 14.3, 35 15.9 C35.5 17.2, 34.3 18.6, 32.8 18.4"
          fill="none"
          stroke="#9B4B4B"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Subtle S-monogram thread */}
        <path
          d="M27.5 16.5 C24.5 14, 19 15.2, 18.5 18.5 C18 22, 25 22.5, 24.5 26 C24 29, 19.5 29.5, 16.5 27.5"
          fill="none"
          stroke="#2D2420"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex min-w-0 flex-col leading-none">
        <span
          className={clsx(
            "whitespace-nowrap font-serif font-semibold tracking-tight text-[#2D2420]",
            titleSizeClass
          )}
        >
          {siteConfig.brandName}
        </span>
        {showSubtitle && (
          <span
            className={clsx(
              "mt-0.5 whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.18em] text-[#55705A]",
              subtitleClassName
            )}
          >
            Handmade Knit &amp; Crochet
          </span>
        )}
      </span>
    </span>
  );
}
