import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/types";

export function CategoryTile({ category }: { category: Category }) {
  return (
    <Link
      href={`/category/${category.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#E7DDD0] bg-white shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B35C5C]/40 hover:shadow-md"
    >
      <div
        className="relative aspect-[4/3] w-full overflow-hidden"
        style={{ backgroundColor: category.accentColor }}
      >
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
        <div>
          <h3 className="font-serif text-sm font-semibold leading-snug text-[#2D2420] sm:text-lg">
            {category.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[#5E4E46] sm:text-sm">
            {category.description}
          </p>
        </div>
        <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#B35C5C] group-hover:text-[#9B4B4B] sm:mt-3">
          <span>Explore</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
