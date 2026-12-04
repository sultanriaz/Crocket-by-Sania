import { siteConfig } from "@/config/site";

/**
 * Formats a PKR amount like "Rs. 1,800", or returns "Price on request" when null.
 */
export function formatPrice(price: number | null): string {
  if (price === null || Number.isNaN(price)) {
    return "Price on request";
  }
  return `${siteConfig.currency.symbol} ${price.toLocaleString("en-US")}`;
}
