import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Gift,
  HeartHandshake,
  Instagram,
  MessageCircle,
  PackageCheck,
  Sparkles,
} from "lucide-react";
import { getSiteUrl, siteConfig } from "@/config/site";
import { categories, products } from "@/data/products";
import { CategoryTile } from "@/components/CategoryTile";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";
import { StitchDivider } from "@/components/StitchDivider";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { MotionFade } from "@/components/MotionFade";
import {
  buildCustomOrderMessage,
  buildGeneralInquiryMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";

export default function HomePage() {
  const siteUrl = getSiteUrl();
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);
  const instagram = siteConfig.socials.find((s) => s.id === "instagram");

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.brandName,
    description: siteConfig.description,
    url: siteUrl,
    telephone: `+${siteConfig.whatsapp.international}`,
    sameAs: siteConfig.socials.map((s) => s.href),
    priceRange: "PKR 850 - PKR 4,800",
  };

  const orderSteps = [
    {
      step: "01",
      title: "Choose Your Piece",
      text: "Browse baby hats, mufflers, winter dresses, sets, and blankets—or request a custom color and size.",
    },
    {
      step: "02",
      title: "Order on WhatsApp",
      text: "Tap 'Order on WhatsApp' on any item or send your full basket in one message—no online checkout needed.",
    },
    {
      step: "03",
      title: "Handmade with Care",
      text: "Sania crafts your order stitch by stitch with soft yarn and confirms colors, size, and timing with you.",
    },
    {
      step: "04",
      title: "Delivered to You",
      text: "Neatly packed and dispatched to your doorstep across Pakistan with delivery details confirmed on WhatsApp.",
    },
  ];

  const whyHandmade = [
    {
      icon: Sparkles,
      title: "Handmade with Soft Yarn",
      text: "Every piece is worked by hand using soft, comfortable yarns suited for delicate baby skin and cozy winter wear.",
    },
    {
      icon: HeartHandshake,
      title: "Custom Sizes & Colors",
      text: "Need a specific baby age, matching sibling shades, or a custom gift bundle? Just share your preference on WhatsApp.",
    },
    {
      icon: Gift,
      title: "Made for Gifting",
      text: "Thoughtful, lasting keepsakes for newborns, winter birthdays, Eid mornings, and baby showers.",
    },
    {
      icon: PackageCheck,
      title: "Personal Attention",
      text: "You chat directly with the maker—every size, shade, and delivery detail is confirmed personally before dispatch.",
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />

      {/* Hero Section */}
      <section className="crochet-pattern-bg border-b border-[#E7DDD0]">
        <div className="mx-auto grid max-w-6xl items-center gap-5 px-4 py-5 sm:gap-10 sm:px-6 sm:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20">
          <div className="space-y-3 sm:space-y-6 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E6C9C6] bg-[#F4E4E2]/80 px-3 py-1 text-[11px] font-semibold text-[#9B4B4B] sm:px-3.5 sm:py-1.5 sm:text-xs">
              <span>Hand-knitted &amp; crocheted in small batches</span>
            </div>

            <h1 className="font-serif text-[1.75rem] leading-[1.15] font-semibold tracking-tight text-[#2D2420] sm:text-5xl lg:text-[3.35rem]">
              Warmth stitched by hand for little ones &amp; loved ones.
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[#5E4E46] sm:text-lg">
              {siteConfig.tagline} Explore cozy baby hats, mufflers, winter
              dresses, matching sets, booties, and keepsake blankets—ordered
              directly on WhatsApp.
            </p>

            <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-row sm:items-center sm:gap-3">
              <Link
                href="/shop"
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full bg-[#B35C5C] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#9B4B4B] sm:min-h-[50px] sm:gap-2 sm:px-7 sm:py-3 sm:text-base"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>

              <WhatsAppButton
                message={buildGeneralInquiryMessage()}
                label="WhatsApp"
                variant="primary"
                size="md"
                className="sm:hidden"
              />
              <WhatsAppButton
                message={buildGeneralInquiryMessage()}
                label="Order on WhatsApp"
                variant="primary"
                size="lg"
                className="hidden sm:inline-flex"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-0.5 text-xs text-[#5E4E46] sm:gap-4 sm:pt-1 sm:text-sm">
              <span>WhatsApp: {siteConfig.whatsapp.display}</span>
              {instagram && (
                <a
                  href={instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="-mx-2 inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-2 font-semibold text-[#B35C5C] hover:text-[#9B4B4B]"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span>{instagram.handle}</span>
                </a>
              )}
            </div>
          </div>

          <div className="order-first lg:order-last lg:col-span-6">
            <div className="relative mx-auto max-w-lg overflow-hidden rounded-2xl border border-[#E7DDD0] bg-[#F4EAE1] p-1.5 shadow-sm sm:rounded-3xl sm:p-2">
              <Image
                src="/hero-crochet.jpg"
                alt="Woven basket of dusty rose, sage, cream, and butter-yellow yarn with a baby beanie, booties, and wooden crochet hook"
                width={1280}
                height={960}
                priority
                className="aspect-[16/10] h-auto w-full rounded-xl object-cover sm:aspect-auto sm:rounded-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-16">
        <SectionHeading
          eyebrow="Browse by Collection"
          title="Handmade Categories"
          subtitle="From newborn bonnets and stay-on booties to scalloped winter dresses and heirloom blankets."
          actionLabel="View full shop"
          actionHref="/shop"
        />

        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {categories.map((cat) => (
            <CategoryTile key={cat.slug} category={cat} />
          ))}
        </div>
      </section>

      <StitchDivider />

      {/* Featured Products */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-16">
        <SectionHeading
          eyebrow="Customer Favorites"
          title="Featured Crochet Pieces"
          subtitle="Timeless staples crafted with soft yarn and gentle textures."
          actionLabel="Shop all items"
          actionHref="/shop"
        />

        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              siteUrl={siteUrl}
            />
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="border-y border-[#E7DDD0] bg-[#F3ECE2]/55">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-16">
          <SectionHeading
            eyebrow="Fresh Off the Hook"
            title="New Arrivals"
            subtitle="Recently added winter dresses, newborn sets, and gift keepsakes."
            actionLabel="Explore new pieces"
            actionHref="/shop"
          />

          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                siteUrl={siteUrl}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How to Order in 4 Steps */}
      <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-16">
        <SectionHeading
          eyebrow="Simple &amp; Personal"
          title="How to Order in 4 Easy Steps"
          subtitle="No complicated checkout—every order is confirmed personally with Sania on WhatsApp."
          align="center"
        />

        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-5 lg:grid-cols-4">
          {orderSteps.map((item, idx) => (
            <MotionFade
              key={item.step}
              delay={idx * 0.05}
              className="flex flex-col rounded-2xl border border-[#E7DDD0] bg-white p-3.5 shadow-xs sm:p-6"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F4E4E2] font-serif text-xs font-bold text-[#9B4B4B] sm:h-10 sm:w-10 sm:text-sm">
                {item.step}
              </span>
              <h3 className="mt-2.5 font-serif text-sm font-semibold text-[#2D2420] sm:mt-4 sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5E4E46] sm:mt-2 sm:text-sm">
                {item.text}
              </p>
            </MotionFade>
          ))}
        </div>

        <div className="mt-6 text-center sm:mt-8">
          <Link
            href="/how-to-order"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#E7DDD0] bg-white px-5 py-2.5 text-sm font-semibold text-[#2D2420] transition-colors hover:border-[#B35C5C]/50 hover:text-[#B35C5C]"
          >
            <span>Read Ordering &amp; Care FAQs</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Why Handmade + Custom Order CTA */}
      <section className="border-y border-[#E7DDD0] bg-[#F8F1E7]">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-16">
          <SectionHeading
            eyebrow="Why Handmade"
            title="Made Slowly, Meant to Last"
            subtitle="Thoughtful craftsmanship you can feel in every stitch."
          />

          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 lg:grid-cols-4">
            {whyHandmade.map((reason) => {
              const Icon = reason.icon;
              return (
                <div
                  key={reason.title}
                  className="rounded-2xl border border-[#E7DDD0] bg-white p-3.5 shadow-xs sm:p-6"
                >
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#E5ECE5] text-[#445B48] sm:h-11 sm:w-11 sm:rounded-2xl">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-2.5 font-serif text-sm font-semibold text-[#2D2420] sm:mt-4 sm:text-lg">
                    {reason.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5E4E46] sm:mt-2 sm:text-sm">
                    {reason.text}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Custom Order Banner */}
          <div className="mt-7 flex flex-col items-start justify-between gap-4 rounded-3xl border border-[#E6C9C6] bg-[#F4E4E2]/70 p-5 sm:mt-10 sm:flex-row sm:items-center sm:gap-6 sm:p-8">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9B4B4B]">
                Bespoke Requests
              </p>
              <h3 className="mt-1 font-serif text-xl font-semibold text-[#2D2420] sm:text-2xl">
                Looking for a custom color, size, or baby gift set?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5E4E46] sm:mt-2 sm:text-sm">
                Send your idea directly to Sania on WhatsApp with a prefilled
                custom order template.
              </p>
            </div>
            <WhatsAppButton
              message={buildCustomOrderMessage()}
              label="Start Custom Order"
              variant="primary"
              size="lg"
              className="w-full shrink-0 sm:w-auto"
            />
          </div>
        </div>
      </section>

      {/* Hidden until real testimonials exist in /config/site.ts */}
      <TestimonialsSection />

      {/* Instagram CTA Section */}
      {instagram && (
        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-16">
          <div className="flex flex-col items-center justify-between gap-5 rounded-3xl border border-[#E7DDD0] bg-white p-5 text-center shadow-xs sm:flex-row sm:gap-6 sm:p-10 sm:text-left">
            <div className="max-w-xl space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FBF1D4] px-3 py-1 text-xs font-semibold text-[#2D2420]">
                <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{instagram.handle}</span>
              </div>
              <h2 className="font-serif text-2xl font-semibold text-[#2D2420] sm:text-3xl">
                See our latest work on Instagram
              </h2>
              <p className="text-sm leading-relaxed text-[#5E4E46] sm:text-base">
                Fresh winter makes, behind-the-scenes yarn palettes, and custom
                baby sets shared weekly.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#B35C5C] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#9B4B4B]"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>Follow on Instagram</span>
              </a>
              <a
                href={buildWhatsAppUrl(buildGeneralInquiryMessage())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#E7DDD0] bg-[#FAF6F0] px-6 py-3 text-sm font-semibold text-[#2D2420] transition-colors hover:bg-[#F3ECE2]"
              >
                <MessageCircle className="h-4 w-4 text-[#1E7D46]" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
