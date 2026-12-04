import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/format";
import type { BasketItem, Product } from "@/types";

/**
 * Builds a clean https://wa.me/<number>?text=<encoded> URL.
 */
export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${siteConfig.whatsapp.international}?text=${encoded}`;
}

/**
 * Quick order message from product cards or general product inquiry.
 */
export function buildQuickProductMessage(
  product: Product,
  productUrl?: string
): string {
  const priceText =
    product.price === null || product.madeToOrder
      ? product.price === null
        ? "Price on request (please share the quote)"
        : `${formatPrice(product.price)} (Made to order)`
      : formatPrice(product.price);

  const lines = [
    `Hi ${siteConfig.brandName}! I'd like to order:`,
    `Item: ${product.name}`,
    `Price: ${priceText}`,
  ];

  if (productUrl) {
    lines.push(`Link: ${productUrl}`);
  }

  lines.push("Please let me know availability and delivery details.");
  return lines.join("\n");
}

/**
 * Detailed order message from the Product Detail Page.
 */
export function buildDetailedProductMessage(params: {
  product: Product;
  size: string;
  color: string;
  quantity: number;
  productUrl: string;
}): string {
  const { product, size, color, quantity, productUrl } = params;
  const isPriceOnRequest = product.price === null;
  const unitPriceText = isPriceOnRequest
    ? "Price on request (please let me know the price)"
    : `${formatPrice(product.price)}${product.madeToOrder ? " (Made to order)" : ""}`;

  const lines = [
    `Hi ${siteConfig.brandName}! I'd like to place an order:`,
    `• Item: ${product.name}`,
    `• Size: ${size}`,
    `• Color: ${color}`,
    `• Quantity: ${quantity}`,
    `• Price: ${unitPriceText}`,
  ];

  if (product.price !== null && quantity > 1) {
    lines.push(`• Subtotal: ${formatPrice(product.price * quantity)}`);
  }

  lines.push(`• Product link: ${productUrl}`);
  lines.push("Please confirm availability, crafting time & delivery.");

  return lines.join("\n");
}

/**
 * Basket checkout message combining all selected items and total.
 */
export function buildBasketOrderMessage(
  items: BasketItem[],
  siteUrl: string
): string {
  const cleanSiteUrl = siteUrl.replace(/\/+$/, "");
  let fixedTotal = 0;
  let hasQuoteItems = false;

  const itemLines = items.map((item, idx) => {
    const linePrice =
      item.price === null
        ? "Price on request"
        : formatPrice(item.price * item.quantity);

    if (item.price === null) {
      hasQuoteItems = true;
    } else {
      fixedTotal += item.price * item.quantity;
    }

    return `${idx + 1}. ${item.name} — Size: ${item.size}, Color: ${item.color}, Qty: ${item.quantity} (${linePrice})\n   ${cleanSiteUrl}/product/${item.slug}`;
  });

  const totalLine =
    fixedTotal > 0 && hasQuoteItems
      ? `Estimated subtotal: ${formatPrice(fixedTotal)} + custom quote items`
      : fixedTotal > 0
        ? `Estimated total: ${formatPrice(fixedTotal)}`
        : "Total: Please share quote for the selected item(s)";

  return [
    `Hi ${siteConfig.brandName}! I'd like to order the following items:`,
    "",
    ...itemLines,
    "",
    totalLine,
    "Please confirm total with delivery charges and crafting time.",
  ].join("\n");
}

/**
 * Custom order CTA prefilled message.
 */
export function buildCustomOrderMessage(itemHint?: string): string {
  return [
    `Hi ${siteConfig.brandName}! I'd like a custom order.`,
    `Item: ${itemHint || "__"}`,
    `Size: __`,
    `Color: __`,
    `Any notes / occasion: __`,
  ].join("\n");
}

/**
 * General inquiry message for floating button or contact CTA.
 */
export function buildGeneralInquiryMessage(): string {
  return `Hi ${siteConfig.brandName}! I saw your handmade crochet collection and would love to ask about an order.`;
}
