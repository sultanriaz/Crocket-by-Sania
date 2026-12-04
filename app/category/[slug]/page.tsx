import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getSiteUrl } from "@/config/site";
import {
  categories,
  getCategoryBySlug,
  getProductsByCategory,
} from "@/data/products";
import { ShopCatalog } from "@/components/ShopCatalog";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { buildCustomOrderMessage } from "@/lib/whatsapp";

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) {
    return { title: "Category Not Found" };
  }

  return {
    title: category.name,
    description: category.intro,
    alternates: {
      canonical: `/category/${category.slug}`,
    },
    openGraph: {
      title: category.name,
      description: category.intro,
      images: [{ url: category.image, alt: category.name }],
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const categoryProducts = getProductsByCategory(category.slug);
  const siteUrl = getSiteUrl();

  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-24 sm:px-6 sm:py-14">
      <Link
        href="/shop"
        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-[#5E4E46] transition-colors hover:text-[#B35C5C]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to full shop</span>
      </Link>

      <div className="mt-4 mb-6 flex flex-col justify-between gap-4 rounded-3xl border border-[#E7DDD0] bg-white p-5 shadow-xs sm:mb-8 sm:flex-row sm:items-end sm:gap-5 sm:p-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#55705A]">
            Collection
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold text-[#2D2420] sm:text-4xl">
            {category.name}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5E4E46] sm:text-base">
            {category.intro}
          </p>
        </div>

        <WhatsAppButton
          message={buildCustomOrderMessage(category.name)}
          label="Custom Request"
          variant="soft"
          className="shrink-0 self-start sm:self-auto"
        />
      </div>

      {/* Category Switcher Pills */}
      <nav
        aria-label="Browse other categories"
        className="no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-1"
      >
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/category/${cat.slug}`}
            className={`inline-flex min-h-[40px] shrink-0 items-center rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
              cat.slug === category.slug
                ? "bg-[#B35C5C] text-white"
                : "border border-[#E7DDD0] bg-white text-[#5E4E46] hover:bg-[#F3ECE2] hover:text-[#2D2420]"
            }`}
          >
            {cat.shortName}
          </Link>
        ))}
      </nav>

      <ShopCatalog
        products={categoryProducts}
        categories={categories}
        siteUrl={siteUrl}
        initialCategory={category.slug}
        hideCategoryChips
      />
    </div>
  );
}
