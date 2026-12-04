import React from "react";

/**
 * Subtle handmade crochet stitch-inspired SVG divider.
 */
export function StitchDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center py-2 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 280 20"
        className="h-5 w-56 text-[#B35C5C]/45"
        fill="none"
      >
        <path
          d="M4 10 H96"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
        <path
          d="M112 10 Q120 3 128 10 Q136 17 144 10 Q152 3 160 10 Q168 17 176 10"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M188 10 H276"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
