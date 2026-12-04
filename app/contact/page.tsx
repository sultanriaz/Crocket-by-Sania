import type { Metadata } from "next";
import { Clock, Instagram, MessageCircle, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  buildCustomOrderMessage,
  buildGeneralInquiryMessage,
} from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: `Reach ${siteConfig.brandName} directly on WhatsApp (${siteConfig.whatsapp.display}) or Instagram for orders and custom crochet requests.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const instagram = siteConfig.socials.find((s) => s.id === "instagram");

  return (
    <div className="mx-auto max-w-4xl px-4 pt-6 pb-24 sm:px-6 sm:py-16">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B35C5C]">
          Get in Touch
        </p>
        <h1 className="mt-1 font-serif text-2xl font-semibold text-[#2D2420] sm:text-4xl">
          Order &amp; Chat Directly with Sania
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-[#5E4E46] sm:mt-3 sm:text-base">
          We keep things simple—no forms or automated bots. Send a WhatsApp
          message or DM on Instagram to place an order, check colors, or ask
          about custom baby sizes.
        </p>
      </div>

      <div className="mt-6 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5">
        {/* WhatsApp Card */}
        <div className="flex flex-col justify-between rounded-3xl border border-[#C6D6C7] bg-white p-5 shadow-xs sm:p-8">
          <div>
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E5ECE5] text-[#1E7D46]">
              <MessageCircle className="h-6 w-6" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-serif text-2xl font-semibold text-[#2D2420]">
              WhatsApp Orders
            </h2>
            <p className="mt-1 text-base font-semibold text-[#1E7D46]">
              {siteConfig.whatsapp.display}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#5E4E46]">
              Fastest way to order ready pieces, confirm delivery charges, or
              discuss yarn shades and baby measurements.
            </p>
          </div>

          <div className="mt-6">
            <WhatsAppButton
              message={buildGeneralInquiryMessage()}
              label="Message on WhatsApp"
              size="lg"
              fullWidth
            />
          </div>
        </div>

        {/* Instagram Card */}
        {instagram && (
          <div className="flex flex-col justify-between rounded-3xl border border-[#E6C9C6] bg-white p-5 shadow-xs sm:p-8">
            <div>
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F4E4E2] text-[#B35C5C]">
                <Instagram className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-serif text-2xl font-semibold text-[#2D2420]">
                Instagram
              </h2>
              <p className="mt-1 text-base font-semibold text-[#B35C5C]">
                {instagram.handle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#5E4E46]">
                Follow along for freshly finished orders, seasonal baby hats,
                behind-the-scenes stitches, and color inspiration.
              </p>
            </div>

            <div className="mt-6">
              <a
                href={instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#B35C5C] px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#9B4B4B]"
              >
                <Instagram className="h-5 w-5" aria-hidden="true" />
                <span>Visit Instagram</span>
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Response-time & Custom order note */}
      <div className="mt-5 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5">
        <div className="flex gap-3.5 rounded-2xl border border-[#E7DDD0] bg-[#FAF6F0] p-4 sm:p-5">
          <Clock
            className="mt-0.5 h-5 w-5 shrink-0 text-[#55705A]"
            aria-hidden="true"
          />
          <div>
            <h3 className="font-serif text-base font-semibold text-[#2D2420]">
              Response Time
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-[#5E4E46]">
              {siteConfig.whatsapp.responseNote}
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E7DDD0] bg-[#FBF1D4]/55 p-4 sm:p-5">
          <div className="flex gap-3.5">
            <Sparkles
              className="mt-0.5 h-5 w-5 shrink-0 text-[#B35C5C]"
              aria-hidden="true"
            />
            <div>
              <h3 className="font-serif text-base font-semibold text-[#2D2420]">
                Have a Custom Idea?
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#5E4E46]">
                Send a prefilled template with item, size, and color.
              </p>
            </div>
          </div>
          <WhatsAppButton
            message={buildCustomOrderMessage()}
            label="Send Custom Order Template"
            variant="ghost"
            size="sm"
          />
        </div>
      </div>
    </div>
  );
}
