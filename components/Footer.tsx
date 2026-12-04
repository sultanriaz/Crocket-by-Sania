import React from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { categories } from "@/data/products";
import { SocialIcon } from "@/components/SocialIcons";
import { buildGeneralInquiryMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(buildGeneralInquiryMessage());

  return (
    <footer className="border-t border-[#E7DDD0] bg-[#F3ECE2]/75 text-[#2D2420]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand summary */}
          <div className="space-y-4 md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4E4E2] font-serif text-base font-bold text-[#B35C5C] ring-1 ring-[#E6C9C6]"
                aria-hidden="true"
              >
                S
              </span>
              <span className="font-serif text-xl font-semibold">
                {siteConfig.brandName}
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#5E4E46]">
              {siteConfig.tagline} Every hat, muffler, winter dress, and baby
              set is handmade with soft yarn.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#1E7D46] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#176638]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp: {siteConfig.whatsapp.display}</span>
              </a>

              {siteConfig.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} (${social.handle})`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#E7DDD0] bg-white px-4 py-2 text-xs font-semibold text-[#2D2420] transition-colors hover:border-[#B35C5C]/40 hover:text-[#B35C5C]"
                >
                  <SocialIcon icon={social.icon} className="h-4 w-4" />
                  <span>{social.name}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-base font-semibold text-[#2D2420]">
              Collections
            </h3>
            <ul className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2 md:grid-cols-1">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="inline-flex min-h-[36px] items-center text-sm text-[#5E4E46] transition-colors hover:text-[#B35C5C]"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links & Info */}
          <div className="md:col-span-4">
            <h3 className="font-serif text-base font-semibold text-[#2D2420]">
              Shop &amp; Info
            </h3>
            <ul className="mt-3 space-y-1.5">
              <li>
                <Link
                  href="/shop"
                  className="inline-flex min-h-[36px] items-center text-sm text-[#5E4E46] transition-colors hover:text-[#B35C5C]"
                >
                  All Products
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="inline-flex min-h-[36px] items-center text-sm text-[#5E4E46] transition-colors hover:text-[#B35C5C]"
                >
                  About the Maker
                </Link>
              </li>
              <li>
                <Link
                  href="/how-to-order"
                  className="inline-flex min-h-[36px] items-center text-sm text-[#5E4E46] transition-colors hover:text-[#B35C5C]"
                >
                  How to Order &amp; FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[36px] items-center text-sm text-[#5E4E46] transition-colors hover:text-[#B35C5C]"
                >
                  Contact
                </Link>
              </li>
            </ul>
            <p className="mt-4 rounded-2xl border border-[#E7DDD0] bg-[#FAF6F0] p-3 text-xs leading-relaxed text-[#5E4E46]">
              {siteConfig.deliveryNote}
            </p>
          </div>
        </div>

        {/* Bottom bar with distinct tasteful DEVELOPER pill button */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#E2D6C8] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#5E4E46]">
            &copy; {new Date().getFullYear()} {siteConfig.brandName}. Handmade
            crochet &amp; knitwear. Orders placed via WhatsApp.
          </p>

          <a
            href={siteConfig.developer.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#5E4E46]/35 bg-transparent px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#5E4E46] transition-colors hover:border-[#2D2420] hover:bg-[#FAF6F0] hover:text-[#2D2420]"
          >
            <span>{siteConfig.developer.label}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
