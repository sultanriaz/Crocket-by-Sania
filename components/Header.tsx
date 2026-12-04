"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, ShoppingBag, X } from "lucide-react";
import clsx from "clsx";
import { siteConfig } from "@/config/site";
import { useBasket } from "@/context/BasketContext";
import { BrandLogo } from "@/components/BrandLogo";
import { SocialIcon } from "@/components/SocialIcons";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { buildCustomOrderMessage } from "@/lib/whatsapp";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/how-to-order", label: "How to Order" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const { totalCount, isHydrated, openDrawer } = useBasket();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileMenuOpen = openForPath === pathname;

  const setMobileMenuOpen = (open: boolean) => {
    setOpenForPath(open ? pathname : null);
  };

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#E7DDD0] bg-[#FAF6F0]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:h-[72px] sm:px-6">
          {/* Mobile & Tablet menu button */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#2D2420] transition-colors hover:bg-[#F3ECE2]"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex min-w-0 items-center rounded-full py-1 pr-1 transition-opacity hover:opacity-90 sm:pr-2"
          >
            <BrandLogo
              showSubtitle
              subtitleClassName="hidden xl:block"
              className="hidden sm:inline-flex"
            />
            <BrandLogo size="sm" className="sm:hidden" />
          </Link>

          {/* Desktop Nav (lg+ so 768px tablets never wrap or crowd) */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-3.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-[#F4E4E2] text-[#9B4B4B] font-semibold"
                      : "text-[#5E4E46] hover:bg-[#F3ECE2] hover:text-[#2D2420]"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions: Socials (sm+) + Basket + Developer (sm+) */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {siteConfig.socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow ${siteConfig.brandName} on ${social.name}`}
                className="hidden h-11 w-11 items-center justify-center rounded-full text-[#5E4E46] transition-colors hover:bg-[#F4E4E2] hover:text-[#B35C5C] sm:inline-flex"
              >
                <SocialIcon icon={social.icon} className="h-5 w-5" />
              </a>
            ))}

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open order basket${isHydrated && totalCount > 0 ? ` (${totalCount} items)` : ""}`}
              className="relative inline-flex h-11 items-center gap-1.5 rounded-full border border-[#E7DDD0] bg-white px-2.5 text-sm font-semibold text-[#2D2420] shadow-xs transition-colors hover:border-[#B35C5C]/40 hover:bg-[#F8F1E7] sm:gap-2 sm:px-3.5"
            >
              <ShoppingBag className="h-4 w-4 text-[#B35C5C]" aria-hidden="true" />
              <span className="hidden sm:inline">Basket</span>
              <span
                className={clsx(
                  "inline-flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-xs font-bold transition-opacity",
                  isHydrated && totalCount > 0
                    ? "bg-[#B35C5C] text-white opacity-100"
                    : "bg-[#F3ECE2] text-[#5E4E46] opacity-90"
                )}
              >
                {isHydrated ? totalCount : 0}
              </span>
            </button>

            <a
              href={siteConfig.developer.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[40px] items-center gap-1 whitespace-nowrap rounded-full border border-[#5E4E46]/30 bg-white/80 px-3 py-1.5 text-[10px] font-semibold tracking-[0.14em] text-[#5E4E46] transition-colors hover:border-[#2D2420] hover:bg-white hover:text-[#2D2420] sm:inline-flex"
            >
              <span>{siteConfig.developer.label}</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      {/* Full-screen mobile & tablet navigation drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[#FAF6F0] lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex h-16 items-center justify-between border-b border-[#E7DDD0] px-4">
            <BrandLogo size="sm" />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#2D2420] hover:bg-[#F3ECE2]"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>

          <nav
            aria-label="Mobile navigation links"
            className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-6"
          >
            <ul className="space-y-2">
              {navLinks.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={clsx(
                        "flex min-h-[52px] items-center rounded-2xl px-4 text-lg font-medium transition-colors",
                        isActive
                          ? "bg-[#F4E4E2] font-semibold text-[#9B4B4B]"
                          : "text-[#2D2420] hover:bg-[#F3ECE2]"
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 space-y-4 border-t border-[#E7DDD0] pt-6">
              <WhatsAppButton
                message={buildCustomOrderMessage()}
                label="Request Custom Order"
                fullWidth
                size="lg"
              />
              <div className="flex items-center justify-between rounded-2xl bg-[#F3ECE2] px-4 py-3">
                <span className="text-sm text-[#5E4E46]">
                  WhatsApp: {siteConfig.whatsapp.display}
                </span>
                <div className="flex items-center gap-2">
                  {siteConfig.socials.map((social) => (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#B35C5C] shadow-xs"
                    >
                      <SocialIcon icon={social.icon} className="h-5 w-5" />
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex justify-center pt-1">
                <a
                  href={siteConfig.developer.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#5E4E46]/35 px-4 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#5E4E46] transition-colors hover:border-[#2D2420] hover:text-[#2D2420]"
                >
                  <span>{siteConfig.developer.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
