import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getSiteUrl, siteConfig } from "@/config/site";
import {
  getCategoryBySlug,
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/data/products";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { ProductCard } from "@/components/ProductCard";
import { SectionHeading } from "@/components/SectionHeading";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.description,
    alternates: {
      canonical: `/product/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} | ${siteConfig.brandName}`,
      description: product.description,
      images: product.images.map((img) => ({
        url: img,
        width: 400,
        height: 450,
        alt: product.name,
      })),
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const category = getCategoryBySlug(product.category);
  const related = getRelatedProducts(product, 4);
  const siteUrl = getSiteUrl();
  const productUrl = `${siteUrl.replace(/\/+$/, "")}/product/${product.slug}`;

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((img) => `${siteUrl.replace(/\/+$/, "")}${img}`),
    category: category?.name ?? product.category,
    brand: {
      "@type": "Brand",
      name: siteConfig.brandName,
    },
    offers:
      product.price !== null
        ? {
            "@type": "Offer",
            priceCurrency: siteConfig.currency.code,
            price: product.price,
            availability: product.madeToOrder
              ? "https://schema.org/MadeToOrder"
              : "https://schema.org/InStock",
            url: productUrl,
          }
        : {
            "@type": "Offer",
            priceCurrency: siteConfig.currency.code,
            availability: "https://schema.org/MadeToOrder",
            url: productUrl,
          },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 pt-6 pb-28 sm:px-6 sm:py-12 md:pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema),
        }}
      />

      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-1.5 text-xs text-[#5E4E46] sm:text-sm"
      >
        <Link href="/" className="hover:text-[#B35C5C]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <Link href="/shop" className="hover:text-[#B35C5C]">
          Shop
        </Link>
        {category && (
          <>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link
              href={`/category/${category.slug}`}
              className="hover:text-[#B35C5C]"
            >
              {category.name}
            </Link>
          </>
        )}
        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="max-w-[190px] truncate font-medium text-[#2D2420] sm:max-w-none" aria-current="page">
          {product.name}
        </span>
      </nav>

      {/* Main Product Section */}
      <ProductDetailClient
        product={product}
        categoryName={category?.name ?? "Handmade"}
        siteUrl={siteUrl}
      />

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-[#E7DDD0] pt-12">
          <SectionHeading
            eyebrow="You May Also Like"
            title="More Handmade Pieces"
            actionLabel="View full shop"
            actionHref="/shop"
          />

          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-7 sm:gap-5 lg:grid-cols-4">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} siteUrl={siteUrl} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
