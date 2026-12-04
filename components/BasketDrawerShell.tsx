"use client";

import dynamic from "next/dynamic";
import { useBasket } from "@/context/BasketContext";

const LazyBasketDrawer = dynamic(
  () => import("@/components/BasketDrawer").then((mod) => mod.BasketDrawer),
  { ssr: false }
);

export function BasketDrawerShell({ siteUrl }: { siteUrl: string }) {
  const { isDrawerOpen } = useBasket();
  if (!isDrawerOpen) return null;
  return <LazyBasketDrawer siteUrl={siteUrl} />;
}
