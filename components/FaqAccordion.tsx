"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import clsx from "clsx";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  placeholderTag?: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className="overflow-hidden rounded-2xl border border-[#E7DDD0] bg-white shadow-xs"
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#FAF6F0]"
            >
              <span className="font-serif text-base font-semibold text-[#2D2420] sm:text-lg">
                {item.question}
              </span>
              <ChevronDown
                className={clsx(
                  "h-5 w-5 shrink-0 text-[#B35C5C] transition-transform duration-200",
                  isOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>

            {isOpen && (
              <div className="border-t border-[#F3ECE2] px-5 py-4 text-sm leading-relaxed text-[#5E4E46]">
                <p>{item.answer}</p>
                {item.placeholderTag && (
                  <p className="mt-2 inline-block rounded-full bg-[#FBF1D4] px-3 py-1 text-xs font-medium text-[#2D2420]">
                    {item.placeholderTag}
                  </p>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
