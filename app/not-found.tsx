import Link from "next/link";
import { ArrowLeft, ShoppingBag } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 sm:py-28">
      <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#F4E4E2] font-serif text-2xl font-bold text-[#B35C5C]">
        404
      </span>
      <h1 className="mt-6 font-serif text-3xl font-semibold text-[#2D2420] sm:text-4xl">
        Dropped a stitch—page not found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#5E4E46] sm:text-base">
        The crochet piece or page you&apos;re looking for doesn&apos;t exist or
        may have been moved.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/shop"
          className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#B35C5C] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#9B4B4B]"
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          <span>Back to the Shop</span>
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#E7DDD0] bg-white px-6 py-2.5 text-sm font-semibold text-[#2D2420] transition-colors hover:bg-[#F3ECE2]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Go Home</span>
        </Link>
      </div>
    </div>
  );
}
