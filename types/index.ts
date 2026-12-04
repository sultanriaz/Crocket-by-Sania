export type CategorySlug =
  | "hats"
  | "mufflers"
  | "winter-dresses"
  | "baby-sets"
  | "booties-mittens"
  | "blankets"
  | "gifts-custom";

export interface Category {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  intro: string;
  accentColor: string;
  image: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  price: number | null;
  description: string;
  sizes: string[];
  colors: ProductColor[];
  images: string[];
  featured: boolean;
  isNew: boolean;
  madeToOrder: boolean;
  careNote: string;
}

export interface BasketItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  price: number | null;
  madeToOrder: boolean;
  size: string;
  color: string;
  quantity: number;
  image: string;
}

export interface SocialLink {
  id: string;
  name: string;
  handle: string;
  href: string;
  icon: "instagram" | "facebook" | "tiktok" | "youtube";
}

export interface Testimonial {
  id: string;
  author: string;
  location?: string;
  quote: string;
  item?: string;
}
