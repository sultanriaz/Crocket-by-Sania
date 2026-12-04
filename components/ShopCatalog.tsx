"use client";

import React, { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import clsx from "clsx";
import type { Category, CategorySlug, Product } from "@/types";
import { ProductCard } from "@/components/ProductCard";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { buildCustomOrderMessage } from "@/lib/whatsapp";

type SortOption = "newest" | "price-asc" | "price-desc";

interface ShopCatalogProps {
  products: Product[];
  categories: Category[];
  siteUrl: string;
  initialCategory?: CategorySlug | "all";
  hideCategoryChips?: boolean;
}

export function ShopCatalog({
  products,
  categories,
  siteUrl,
  initialCategory = "all",
  hideCategoryChips = false,
}: ShopCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    CategorySlug | "all"
  >(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      const matchesCategory =
        selectedCategory === "all" || p.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      return (
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.colors.some((c) => c.name.toLowerCase().includes(query))
      );
    });

    const sorted = [...list];
    if (sortBy === "newest") {
      sorted.sort((a, b) => {
        if (a.isNew !== b.isNew) return a.isNew ? -1 : 1;
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return 0;
      });
    } else if (sortBy === "price-asc") {
      sorted.sort((a, b) => {
        if (a.price === null && b.price === null) return 0;
        if (a.price === null) return 1;
        if (b.price === null) return -1;
        return a.price - b.price;
      });
    } else if (sortBy === "price-desc") {
      sorted.sort((a, b) => {
        if (a.price === null && b.price === null) return 0;
        if (a.price === null) return 1;
        if (b.price === null) return -1;
        return b.price - a.price;
      });
    }

    return sorted;
  }, [products, selectedCategory, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategory(initialCategory);
    setSearchQuery("");
    setSortBy("newest");
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-2.5 rounded-2xl border border-[#E7DDD0] bg-white p-3 shadow-xs sm:gap-4 sm:p-5">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5E4E46]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search hats, mufflers, dresses..."
              aria-label="Search crochet products"
              className="min-h-[44px] w-full rounded-full border border-[#E7DDD0] bg-[#FAF6F0] pr-12 pl-10 text-base text-[#2D2420] placeholder:text-[#5E4E46]/70 focus:border-[#B35C5C] focus:bg-white focus:outline-none sm:text-sm"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-0.5 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-[#5E4E46] hover:bg-[#E7DDD0]/60"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Sort Select */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal
              className="h-4 w-4 shrink-0 text-[#5E4E46]"
              aria-hidden="true"
            />
            <label htmlFor="catalog-sort" className="sr-only">
              Sort products
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="min-h-[44px] w-full rounded-full border border-[#E7DDD0] bg-[#FAF6F0] px-4 py-2 text-base font-medium text-[#2D2420] focus:border-[#B35C5C] focus:outline-none sm:w-auto sm:text-sm"
            >
              <option value="newest">Sort: Newest &amp; Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Filter Chips */}
        {!hideCategoryChips && (
          <div
            className="no-scrollbar flex gap-2 overflow-x-auto pb-1"
            role="group"
            aria-label="Filter by category"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              aria-pressed={selectedCategory === "all"}
              className={clsx(
                "min-h-[44px] shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                selectedCategory === "all"
                  ? "bg-[#B35C5C] text-white"
                  : "border border-[#E7DDD0] bg-[#FAF6F0] text-[#5E4E46] hover:bg-[#F3ECE2] hover:text-[#2D2420]"
              )}
            >
              All ({products.length})
            </button>
            {categories.map((cat) => {
              const active = selectedCategory === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  aria-pressed={active}
                  className={clsx(
                    "min-h-[44px] shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm",
                    active
                      ? "bg-[#B35C5C] text-white"
                      : "border border-[#E7DDD0] bg-[#FAF6F0] text-[#5E4E46] hover:bg-[#F3ECE2] hover:text-[#2D2420]"
                  )}
                >
                  {cat.shortName}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Result Count */}
      <div className="flex items-center justify-between text-sm text-[#5E4E46]">
        <p aria-live="polite">
          Showing{" "}
          <span className="font-semibold text-[#2D2420]">
            {filteredProducts.length}
          </span>{" "}
          {filteredProducts.length === 1 ? "item" : "items"}
        </p>
        {(selectedCategory !== initialCategory || searchQuery.trim() !== "") && (
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-[44px] rounded-full px-3 text-xs font-semibold text-[#B35C5C] hover:bg-[#F4E4E2]"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Grid or Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#D8CBB9] bg-white px-6 py-14 text-center">
          <h3 className="font-serif text-xl font-semibold text-[#2D2420]">
            No matching items found
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#5E4E46]">
            Try clearing your search or choosing another category—or message us
            on WhatsApp if you&apos;d like Sania to crochet something custom.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[44px] rounded-full border border-[#E7DDD0] bg-[#FAF6F0] px-5 py-2.5 text-sm font-semibold text-[#2D2420] hover:bg-[#F3ECE2]"
            >
              Show All Items
            </button>
            <WhatsAppButton
              message={buildCustomOrderMessage(searchQuery || undefined)}
              label="Ask for a Custom Order"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              siteUrl={siteUrl}
            />
          ))}
        </div>
      )}
    </div>
  );
}
