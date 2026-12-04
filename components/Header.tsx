"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import clsx from "clsx";
import { siteConfig } from "@/config/site";
import { useBasket } from "@/context/BasketContext";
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
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-[72px] sm:px-6">
          {/* Mobile menu button */}
          <div className="flex items-center gap-2 md:hidden">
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
            className="flex items-center gap-2.5 rounded-full py-1 pr-2 transition-opacity hover:opacity-85"
          >
            <span
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4E4E2] font-serif text-base font-bold text-[#B35C5C] ring-1 ring-[#E6C9C6]"
              aria-hidden="true"
            >
              S
            </span>
            <span className="font-serif text-lg font-semibold tracking-tight text-[#2D2420] sm:text-xl">
              {siteConfig.brandName}
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 md:flex"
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
                    "inline-flex min-h-[44px] items-center rounded-full px-4 text-sm font-medium transition-colors",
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

          {/* Right Actions: Socials + Basket */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {siteConfig.socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow ${siteConfig.brandName} on ${social.name}`}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#5E4E46] transition-colors hover:bg-[#F4E4E2] hover:text-[#B35C5C]"
              >
                <SocialIcon icon={social.icon} className="h-5 w-5" />
              </a>
            ))}

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open order basket${isHydrated && totalCount > 0 ? ` (${totalCount} items)` : ""}`}
              className="relative inline-flex h-11 items-center gap-2 rounded-full border border-[#E7DDD0] bg-white px-3.5 text-sm font-semibold text-[#2D2420] shadow-xs transition-colors hover:border-[#B35C5C]/40 hover:bg-[#F8F1E7]"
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
          </div>
        </div>
      </header>

      {/* Full-screen mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[#FAF6F0] md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex h-16 items-center justify-between border-b border-[#E7DDD0] px-4">
            <span className="font-serif text-lg font-semibold text-[#2D2420]">
              {siteConfig.brandName}
            </span>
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
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
