import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Instagram, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { StitchDivider } from "@/components/StitchDivider";
import { buildCustomOrderMessage } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About the Maker",
  description: `Learn the story behind ${siteConfig.brandName}—handmade crochet baby wear, mufflers, and heirloom gifts crafted stitch by stitch.`,
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  const instagram = siteConfig.socials.find((s) => s.id === "instagram");

  return (
    <div className="mx-auto max-w-5xl px-4 pt-6 pb-24 sm:px-6 sm:py-16">
      <div className="grid items-center gap-6 sm:gap-10 lg:grid-cols-12">
        <div className="space-y-4 sm:space-y-5 lg:col-span-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B35C5C]">
            The Maker&apos;s Story
          </p>
          <h1 className="font-serif text-2xl font-semibold tracking-tight text-[#2D2420] sm:text-4xl">
            Every stitch starts with patience, warmth, and a love for handmade
            craft.
          </h1>

          <div className="space-y-3 text-sm leading-relaxed text-[#5E4E46] sm:space-y-4 sm:text-base">
            <p>
              Welcome to <strong>{siteConfig.brandName}</strong>. What began
              several winters ago as quiet evenings crocheting warm baby hats
              and mufflers for nieces and newborns in the family slowly grew
              into a small home-based studio.
            </p>
            <p>
              Every bonnet, winter dress, pair of stay-on booties, and
              granny-square blanket is worked completely by hand in small
              batches using soft yarns chosen for comfort and everyday warmth.
              Nothing here is factory-knit—a single baby dress or blanket takes
              many hours of careful, patient stitchwork.
            </p>
            <p>
              Because every order starts with a direct chat on WhatsApp, we can
              easily tailor colors to match a nursery palette, adjust measurements
              for your baby&apos;s age, or wrap a newborn hamper with a
              handwritten note for gifting.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/shop"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#B35C5C] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9B4B4B]"
            >
              <span>Browse Catalogue</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <WhatsAppButton
              message={buildCustomOrderMessage()}
              label="Chat on WhatsApp"
              variant="soft"
            />
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-3xl border border-[#E7DDD0] bg-[#EFE6DA] p-2 shadow-sm">
            <Image
              src="/about-yarn.jpg"
              alt="Artisan crochet studio tabletop with pastel yarn skeins, wooden hooks, brass scissors, and folded handmade baby knitwear"
              width={1120}
              height={920}
              className="h-auto w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>

      <StitchDivider className="my-7 sm:my-12" />

      <div className="grid gap-3.5 sm:grid-cols-3 sm:gap-5">
        <div className="rounded-2xl border border-[#E7DDD0] bg-white p-4 shadow-xs sm:p-6">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F4E4E2] text-[#B35C5C]">
            <Heart className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-serif text-base font-semibold text-[#2D2420] sm:mt-4 sm:text-lg">
            Small-Batch Care
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#5E4E46] sm:mt-2 sm:text-sm">
            Each order is checked stitch by stitch, tidied, and neatly wrapped
            before dispatch.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7DDD0] bg-white p-4 shadow-xs sm:p-6">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E5ECE5] text-[#55705A]">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-serif text-base font-semibold text-[#2D2420] sm:mt-4 sm:text-lg">
            Soft, Cozy Yarns
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#5E4E46] sm:mt-2 sm:text-sm">
            Crafted with soft yarns suited for cozy winter layering, baby hats,
            booties, and keepsake blankets.
          </p>
        </div>

        <div className="rounded-2xl border border-[#E7DDD0] bg-white p-4 shadow-xs sm:p-6">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FBF1D4] text-[#2D2420]">
            <Instagram className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-3 font-serif text-base font-semibold text-[#2D2420] sm:mt-4 sm:text-lg">
            Follow the Studio
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[#5E4E46] sm:mt-2 sm:text-sm">
            See recent customer orders and color combinations on{" "}
            {instagram ? (
              <a
                href={instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#B35C5C] underline underline-offset-2"
              >
                {instagram.handle}
              </a>
            ) : (
              "Instagram"
            )}
            .
          </p>
        </div>
      </div>
    </div>
  );
}
