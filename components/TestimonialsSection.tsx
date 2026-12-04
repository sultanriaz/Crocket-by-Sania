import React from "react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/SectionHeading";
import type { Testimonial } from "@/types";

/**
 * Stays completely hidden until real customer testimonials are added in /config/site.ts.
 */
export function TestimonialsSection() {
  const testimonials: readonly Testimonial[] = siteConfig.testimonials;
  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-16">
      <SectionHeading
        eyebrow="Kind Words"
        title="Loved by Families"
        align="center"
      />
      <div className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 sm:mt-8 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-3">
        {testimonials.map((t) => (
          <blockquote
            key={t.id}
            className="flex w-[84%] shrink-0 snap-start flex-col justify-between rounded-2xl border border-[#E7DDD0] bg-white p-4 shadow-xs sm:w-auto sm:p-6"
          >
            <p className="text-sm leading-relaxed text-[#5E4E46]">
              &ldquo;{t.quote}&rdquo;
            </p>
            <footer className="mt-4 border-t border-[#F3ECE2] pt-3">
              <p className="text-xs font-semibold text-[#2D2420]">
                {t.author}
                {t.location ? ` — ${t.location}` : ""}
              </p>
              {t.item && (
                <p className="mt-0.5 text-[11px] font-medium text-[#55705A]">
                  {t.item}
                </p>
              )}
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
