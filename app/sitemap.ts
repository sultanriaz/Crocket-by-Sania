import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/config/site";
import { categories, products } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl().replace(/\/+$/, "");
  const now = new Date();

  const staticRoutes = [
    { url: `${baseUrl}/`, priority: 1.0 },
    { url: `${baseUrl}/shop`, priority: 0.9 },
    { url: `${baseUrl}/about`, priority: 0.7 },
    { url: `${baseUrl}/how-to-order`, priority: 0.7 },
    { url: `${baseUrl}/contact`, priority: 0.7 },
  ].map((route) => ({
    url: route.url,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route.priority,
  }));

  const categoryRoutes = categories.map((cat) => ({
    url: `${baseUrl}/category/${cat.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const productRoutes = products.map((product) => ({
    url: `${baseUrl}/product/${product.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
