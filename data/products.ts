import type { Category, CategorySlug, Product } from "@/types";

export const categories: Category[] = [
  {
    slug: "hats",
    name: "Baby Hats & Beanies",
    shortName: "Hats & Beanies",
    description:
      "Snug ribbed beanies, earflap caps, and sweet pom-pom hats stitched in soft yarn.",
    intro:
      "Thoughtfully sized for newborns to toddlers, each hat and beanie is crocheted with soft, breathable yarn that keeps little ears warm without feeling heavy.",
    accentColor: "#EED7D4",
    image: "/products/cloud-pom-beanie.jpg",
  },
  {
    slug: "mufflers",
    name: "Mufflers & Scarves",
    shortName: "Mufflers",
    description:
      "Cozy keyhole mufflers, textured winter scarves, and everyday wraps.",
    intro:
      "From easy-tuck baby keyhole mufflers to soft adult winter scarves, every piece is hand-worked stitch by stitch for gentle warmth on crisp mornings.",
    accentColor: "#DCE5DC",
    image: "/products/honeycomb-keyhole-muffler.jpg",
  },
  {
    slug: "winter-dresses",
    name: "Winter Dresses",
    shortName: "Winter Dresses",
    description:
      "Heirloom-inspired crochet frocks, pinafores, and scalloped winter dresses.",
    intro:
      "Delicate yoke textures, scalloped hems, and cozy sleeves made for winter gatherings, Eid mornings, and milestone photos.",
    accentColor: "#F6E7C8",
    image: "/products/blossom-yoke-dress.jpg",
  },
  {
    slug: "baby-sets",
    name: "Baby Sets",
    shortName: "Baby Sets",
    description:
      "Coordinated hat, muffler, and booties sets ready for gifting or first winters.",
    intro:
      "Matched three-piece bundles combining a cozy hat, soft muffler, and snug booties—carefully packed and ideal for baby showers or newborn gifts.",
    accentColor: "#EADFD7",
    image: "/products/rosebud-three-piece-set.jpg",
  },
  {
    slug: "booties-mittens",
    name: "Booties & Mittens",
    shortName: "Booties & Mittens",
    description:
      "Stay-on knitted booties, mary-jane slippers, and thumbless baby mittens.",
    intro:
      "Designed to stay comfortably on active little feet and hands, finished with soft ties or ribbed cuffs that never pinch.",
    accentColor: "#E4E8DF",
    image: "/products/cuffed-rib-booties.jpg",
  },
  {
    slug: "blankets",
    name: "Blankets",
    shortName: "Blankets",
    description:
      "Granny-square throws, stroller blankets, and heirloom crib keepsakes.",
    intro:
      "Hand-joined squares and soft rippled stripes crocheted into cozy crib and stroller blankets made to be treasured for years.",
    accentColor: "#F3DFDC",
    image: "/products/meadow-granny-blanket.jpg",
  },
  {
    slug: "gifts-custom",
    name: "Gifts & Custom Orders",
    shortName: "Gifts & Custom",
    description:
      "Custom colorways, name tags, and bespoke gift bundles made to your request.",
    intro:
      "Have a specific color palette, nursery theme, or special size in mind? Browse custom gift ideas or message us on WhatsApp to design yours together.",
    accentColor: "#EFE5CE",
    image: "/products/bespoke-newborn-hamper.jpg",
  },
];

export const products: Product[] = [
  // 1. Baby Hats & Beanies
  {
    id: "prod-01",
    slug: "cloud-pom-beanie",
    name: "Cloud Pom-Pom Baby Beanie",
    category: "hats",
    price: 1200,
    description:
      "A classic ribbed crochet beanie topped with a fluffy handmade yarn pom-pom. Soft, stretchy around the brim, and gentle on baby skin for everyday winter outings.",
    sizes: ["0-3m", "3-6m", "6-12m", "1-2y"],
    colors: [
      { name: "Oat Cream", hex: "#EFE6D8" },
      { name: "Dusty Rose", hex: "#C87D7D" },
      { name: "Soft Sage", hex: "#8FA893" },
    ],
    images: [
      "/products/cloud-pom-beanie.jpg",
      "/products/cloud-pom-beanie-detail.jpg",
    ],
    featured: true,
    isNew: true,
    madeToOrder: false,
    careNote: "Hand wash gently in cool water and lay flat on a towel to dry.",
  },
  {
    id: "prod-02",
    slug: "teddy-earflap-bonnet",
    name: "Teddy Earflap Bonnet",
    category: "hats",
    price: 1450,
    description:
      "Sweet rounded baby bonnet with playful bear ears, snug earflaps, and braided ties to keep it securely in place on breezy evenings.",
    sizes: ["0-3m", "3-6m", "6-12m"],
    colors: [
      { name: "Warm Cocoa", hex: "#9E7B66" },
      { name: "Buttercream", hex: "#F2DCA8" },
      { name: "Blush Pink", hex: "#DFB2B2" },
    ],
    images: [
      "/products/teddy-earflap-bonnet.jpg",
      "/products/teddy-earflap-bonnet-detail.jpg",
    ],
    featured: false,
    isNew: true,
    madeToOrder: false,
    careNote: "Hand wash cold with mild soap; reshape ears while damp and air dry.",
  },
  {
    id: "prod-03",
    slug: "scallop-trim-pixie-hat",
    name: "Scallop Trim Pixie Hat",
    category: "hats",
    price: 1350,
    description:
      "Delicate pointed pixie silhouette finished with a scalloped face border and soft chin ribbon. Handmade with soft yarn for snug warmth.",
    sizes: ["0-3m", "3-6m", "6-12m", "1-2y"],
    colors: [
      { name: "Rosewood", hex: "#B97375" },
      { name: "Ivory", hex: "#F5EFE6" },
      { name: "Mist Sage", hex: "#9EB3A2" },
    ],
    images: [
      "/products/cloud-pom-beanie-detail.jpg",
      "/products/teddy-earflap-bonnet-detail.jpg",
    ],
    featured: false,
    isNew: false,
    madeToOrder: true,
    careNote: "Spot clean or gentle cold hand wash; do not wring or tumble dry.",
  },

  // 2. Mufflers & Scarves
  {
    id: "prod-04",
    slug: "honeycomb-keyhole-muffler",
    name: "Honeycomb Keyhole Baby Muffler",
    category: "mufflers",
    price: 1300,
    description:
      "An easy pull-through keyhole muffler that stays neatly tucked without bulky knots. Textured crochet stitches add plush warmth for toddlers and babies.",
    sizes: ["6-12m", "1-2y", "3-5y"],
    colors: [
      { name: "Sage Leaf", hex: "#8FA893" },
      { name: "Butter Yellow", hex: "#EED28E" },
      { name: "Dusty Rose", hex: "#C87D7D" },
    ],
    images: [
      "/products/honeycomb-keyhole-muffler.jpg",
      "/products/honeycomb-keyhole-muffler-detail.jpg",
    ],
    featured: true,
    isNew: false,
    madeToOrder: false,
    careNote: "Hand wash in lukewarm water; press excess water in a towel and dry flat.",
  },
  {
    id: "prod-05",
    slug: "cable-knit-winter-scarf",
    name: "Classic Ribbed Winter Muffler",
    category: "mufflers",
    price: 2200,
    description:
      "Generously sized ribbed muffler with soft fringe ends, crafted for older kids and adults who love timeless handmade texture.",
    sizes: ["Kids (4-10y)", "Teen / Adult"],
    colors: [
      { name: "Espresso", hex: "#5B463C" },
      { name: "Camel Oat", hex: "#C9AD93" },
      { name: "Muted Rose", hex: "#BC7C7C" },
    ],
    images: [
      "/products/honeycomb-keyhole-muffler-detail.jpg",
      "/products/ruffle-edge-neck-warmer-detail.jpg",
    ],
    featured: false,
    isNew: true,
    madeToOrder: false,
    careNote: "Hand wash cold and dry flat to preserve ribbed elasticity.",
  },
  {
    id: "prod-06",
    slug: "ruffle-edge-neck-warmer",
    name: "Ruffle Edge Neck Warmer",
    category: "mufflers",
    price: 1150,
    description:
      "Lightweight slip-on cowl finished with a gentle ruffled edge. Keeps little necks cozy under winter coats and sweaters.",
    sizes: ["6-12m", "1-2y", "2-4y"],
    colors: [
      { name: "Petal Pink", hex: "#DFB0B0" },
      { name: "Cream", hex: "#F3ECE1" },
      { name: "Eucalyptus", hex: "#8FA695" },
    ],
    images: [
      "/products/ruffle-edge-neck-warmer.jpg",
      "/products/ruffle-edge-neck-warmer-detail.jpg",
    ],
    featured: false,
    isNew: false,
    madeToOrder: true,
    careNote: "Gentle cold hand wash; dry flat away from direct heat.",
  },

  // 3. Winter Dresses
  {
    id: "prod-07",
    slug: "blossom-yoke-dress",
    name: "Blossom Yoke Winter Dress",
    category: "winter-dresses",
    price: 3600,
    description:
      "A cozy long-sleeved baby winter frock featuring a textured circular yoke, wooden back buttons, and a softly flared skirt. Handmade with soft yarn.",
    sizes: ["0-3m", "3-6m", "6-12m", "1-2y"],
    colors: [
      { name: "Dusty Rose", hex: "#C87D7D" },
      { name: "Oatmeal", hex: "#E8DDD0" },
      { name: "Sage Mist", hex: "#8FA893" },
    ],
    images: [
      "/products/blossom-yoke-dress.jpg",
      "/products/blossom-yoke-dress-detail.jpg",
    ],
    featured: true,
    isNew: true,
    madeToOrder: true,
    careNote: "Button up before gentle cold hand wash; dry flat on a clean towel.",
  },
  {
    id: "prod-08",
    slug: "buttercup-scallop-frock",
    name: "Buttercup Scallop Knit Frock",
    category: "winter-dresses",
    price: 3400,
    description:
      "Warm sleeveless pinafore dress trimmed with scalloped lace-like edging—easy to layer over long-sleeve tees or thermals.",
    sizes: ["3-6m", "6-12m", "1-2y", "2-3y"],
    colors: [
      { name: "Butter Yellow", hex: "#EED28E" },
      { name: "Warm Ivory", hex: "#F5EFE4" },
      { name: "Rose Clay", hex: "#C4847A" },
    ],
    images: [
      "/products/blossom-yoke-dress-detail.jpg",
      "/products/blossom-yoke-dress.jpg",
    ],
    featured: false,
    isNew: false,
    madeToOrder: true,
    careNote: "Hand wash cool, reshape scalloped hem, and air dry flat.",
  },
  {
    id: "prod-09",
    slug: "heirloom-pleat-cardigan-dress",
    name: "Heirloom Pleated Cardigan Dress",
    category: "winter-dresses",
    price: 4200,
    description:
      "Full-length winter dress with a neat Peter Pan collar, ribbed bodice, and twirl-ready pleated skirt—crafted to order for birthdays and winter festivities.",
    sizes: ["6-12m", "1-2y", "2-3y", "3-4y"],
    colors: [
      { name: "Berry Rose", hex: "#A85D63" },
      { name: "Soft Cream", hex: "#F4EDE2" },
    ],
    images: [
      "/products/blossom-yoke-dress.jpg",
      "/products/blossom-yoke-dress-detail.jpg",
    ],
    featured: false,
    isNew: true,
    madeToOrder: true,
    careNote: "Gentle hand wash in cool water; never hang wet so the skirt keeps its shape.",
  },

  // 4. Baby Sets
  {
    id: "prod-10",
    slug: "rosebud-three-piece-set",
    name: "Rosebud 3-Piece Baby Set",
    category: "baby-sets",
    price: 3200,
    description:
      "A coordinated winter bundle including a pom-pom beanie, keyhole muffler, and cuffed stay-on booties. Handmade with soft yarn and ready to gift.",
    sizes: ["0-3m", "3-6m", "6-12m"],
    colors: [
      { name: "Dusty Rose", hex: "#C87D7D" },
      { name: "Cream & Sage", hex: "#DDE5DC" },
      { name: "Warm Biscuit", hex: "#D6BC9F" },
    ],
    images: [
      "/products/rosebud-three-piece-set.jpg",
      "/products/rosebud-three-piece-set-detail.jpg",
    ],
    featured: true,
    isNew: true,
    madeToOrder: false,
    careNote: "Hand wash all three pieces in cold water and dry flat.",
  },
  {
    id: "prod-11",
    slug: "sage-meadow-newborn-set",
    name: "Sage Meadow Newborn Bundle",
    category: "baby-sets",
    price: 3000,
    description:
      "Gender-neutral newborn set featuring an earflap beanie, cozy mini muffler, and soft-sole booties in calming botanical tones.",
    sizes: ["Newborn", "0-3m", "3-6m"],
    colors: [
      { name: "Sage Green", hex: "#8FA893" },
      { name: "Oat Cream", hex: "#EFE6D8" },
      { name: "Buttercream", hex: "#F3D999" },
    ],
    images: [
      "/products/rosebud-three-piece-set-alt.jpg",
      "/products/rosebud-three-piece-set-alt-detail.jpg",
    ],
    featured: true,
    isNew: false,
    madeToOrder: false,
    careNote: "Gentle hand wash with mild baby detergent; air dry flat.",
  },
  {
    id: "prod-12",
    slug: "buttercup-cozy-trio",
    name: "Buttercup Cozy Trio Set",
    category: "baby-sets",
    price: 3350,
    description:
      "Warm sunshine-toned hat, scarf muffler, and tie booties crocheted in plush texture—made to keep babies snug from head to toe.",
    sizes: ["0-3m", "3-6m", "6-12m", "1-2y"],
    colors: [
      { name: "Butter Yellow", hex: "#EED28E" },
      { name: "Almond Cream", hex: "#EFE5D6" },
    ],
    images: [
      "/products/buttercup-cozy-trio.jpg",
      "/products/buttercup-cozy-trio-detail.jpg",
    ],
    featured: false,
    isNew: false,
    madeToOrder: true,
    careNote: "Hand wash cool; reshape booties with tissue paper while drying flat.",
  },

  // 5. Booties & Mittens
  {
    id: "prod-13",
    slug: "cuffed-rib-booties",
    name: "Cuffed Rib Stay-On Booties",
    category: "booties-mittens",
    price: 950,
    description:
      "Fold-over ribbed ankle cuffs and soft woven ties ensure these booties stay gently on wiggling little feet.",
    sizes: ["0-3m", "3-6m", "6-12m"],
    colors: [
      { name: "Oatmeal", hex: "#E5D8C8" },
      { name: "Dusty Rose", hex: "#C87D7D" },
      { name: "Sage", hex: "#8FA893" },
    ],
    images: [
      "/products/cuffed-rib-booties.jpg",
      "/products/cuffed-rib-booties-detail.jpg",
    ],
    featured: true,
    isNew: false,
    madeToOrder: false,
    careNote: "Hand wash in cool water and dry flat.",
  },
  {
    id: "prod-14",
    slug: "no-scratch-baby-mittens",
    name: "Soft-Cuff Baby Mittens",
    category: "booties-mittens",
    price: 850,
    description:
      "Thumbless newborn and infant mittens with a soft ribbed wrist band—great for chilly mornings and keeping tiny hands cozy.",
    sizes: ["Newborn", "0-3m", "3-6m"],
    colors: [
      { name: "Cream", hex: "#F3ECE1" },
      { name: "Blush", hex: "#DFB0B0" },
      { name: "Mint Sage", hex: "#9DB5A3" },
    ],
    images: [
      "/products/no-scratch-baby-mittens.jpg",
      "/products/no-scratch-baby-mittens-detail.jpg",
    ],
    featured: false,
    isNew: true,
    madeToOrder: false,
    careNote: "Hand wash cold with mild soap and air dry flat.",
  },
  {
    id: "prod-15",
    slug: "petal-mary-jane-booties",
    name: "Petal Button Mary-Jane Booties",
    category: "booties-mittens",
    price: 1100,
    description:
      "Sweet strap booties accented with a tiny crochet flower and secure button closure. Pairs wonderfully with our winter dresses.",
    sizes: ["0-3m", "3-6m", "6-12m"],
    colors: [
      { name: "Rose Petal", hex: "#D18E8E" },
      { name: "Warm White", hex: "#F6F1E9" },
      { name: "Buttercream", hex: "#F2DCA8" },
    ],
    images: [
      "/products/cuffed-rib-booties-detail.jpg",
      "/products/no-scratch-baby-mittens-detail.jpg",
    ],
    featured: false,
    isNew: false,
    madeToOrder: true,
    careNote: "Spot clean or gentle cool hand wash; dry flat.",
  },

  // 6. Blankets
  {
    id: "prod-16",
    slug: "meadow-granny-blanket",
    name: "Meadow Granny-Square Baby Blanket",
    category: "blankets",
    price: 4800,
    description:
      "Hand-crocheted pastel granny squares joined seamlessly with a scalloped cream border. Sized for strollers, cribs, and tummy time.",
    sizes: ["Stroller (30x36 in)", "Crib (36x45 in)"],
    colors: [
      { name: "Pastel Meadow", hex: "#CBD9CC" },
      { name: "Rose & Cream", hex: "#E5C1BD" },
    ],
    images: [
      "/products/meadow-granny-blanket.jpg",
      "/products/meadow-granny-blanket-detail.jpg",
    ],
    featured: true,
    isNew: false,
    madeToOrder: true,
    careNote: "Hand wash gently in cool water, support weight when lifting, dry flat.",
  },
  {
    id: "prod-17",
    slug: "cloud-ripple-crib-throw",
    name: "Cloud Ripple Crib Blanket",
    category: "blankets",
    price: 4500,
    description:
      "Gentle wavy stripes in calming cream, butter yellow, and dusty rose. Lightweight yet cozy for naps and nursery styling.",
    sizes: ["Stroller (30x36 in)", "Crib (36x45 in)"],
    colors: [
      { name: "Rose & Butter", hex: "#E8C5B8" },
      { name: "Sage & Oat", hex: "#C8D5C9" },
    ],
    images: [
      "/products/meadow-granny-blanket-detail.jpg",
      "/products/meadow-granny-blanket.jpg",
    ],
    featured: false,
    isNew: true,
    madeToOrder: true,
    careNote: "Cold gentle hand wash; lay flat on a clean sheet to dry evenly.",
  },
  {
    id: "prod-18",
    slug: "waffle-stitch-receiving-blanket",
    name: "Waffle Stitch Receiving Blanket",
    category: "blankets",
    price: 4200,
    description:
      "Deep tactile waffle-stitch texture in a single serene shade, bordered with neat ribbing for everyday cuddles.",
    sizes: ["Receiving (32x32 in)", "Crib (36x45 in)"],
    colors: [
      { name: "Warm Cream", hex: "#F2E9DC" },
      { name: "Sage Mist", hex: "#8FA893" },
      { name: "Dusty Rose", hex: "#C87D7D" },
    ],
    images: [
      "/products/meadow-granny-blanket.jpg",
      "/products/meadow-granny-blanket-detail.jpg",
    ],
    featured: false,
    isNew: false,
    madeToOrder: true,
    careNote: "Hand wash cool; do not iron or tumble dry.",
  },

  // 7. Gifts & Custom Orders
  {
    id: "prod-19",
    slug: "bespoke-newborn-hamper",
    name: "Custom Newborn Gift Hamper",
    category: "gifts-custom",
    price: null,
    description:
      "Build your own baby gift box—choose any combination of beanie, booties, mittens, muffler, or mini blanket in your preferred colors, wrapped with a handwritten card.",
    sizes: ["Newborn", "0-3m", "3-6m", "Custom"],
    colors: [
      { name: "Custom Palette", hex: "#D6A3A3" },
      { name: "Neutral Cream & Sage", hex: "#B7C7B9" },
    ],
    images: [
      "/products/bespoke-newborn-hamper.jpg",
      "/products/bespoke-newborn-hamper-detail.jpg",
    ],
    featured: false,
    isNew: true,
    madeToOrder: true,
    careNote: "Care card included inside every gift hamper.",
  },
  {
    id: "prod-20",
    slug: "custom-color-winter-dress",
    name: "Custom Size & Color Dress",
    category: "gifts-custom",
    price: null,
    description:
      "Need a special age measurement, matching sibling outfits, or specific color theme for a winter wedding or Eid? Message Sania with your idea for a custom quote.",
    sizes: ["0-6m", "6-12m", "1-2y", "2-4y", "Custom"],
    colors: [
      { name: "Your Choice", hex: "#C87D7D" },
      { name: "Pastel Mix", hex: "#F0D69A" },
    ],
    images: [
      "/products/blossom-yoke-dress.jpg",
      "/products/bespoke-newborn-hamper-detail.jpg",
    ],
    featured: false,
    isNew: false,
    madeToOrder: true,
    careNote: "Care instructions tailored to chosen yarn weight.",
  },
  {
    id: "prod-21",
    slug: "floral-crochet-bouquet-keepsake",
    name: "Handmade Crochet Flower Keepsake",
    category: "gifts-custom",
    price: 1650,
    description:
      "A lasting gift bouquet of hand-crocheted roses, daisies, and sage leaves wrapped in kraft paper—never wilts and brightens any room.",
    sizes: ["Single Stem", "3-Stem Mini", "5-Stem Bouquet"],
    colors: [
      { name: "Rose & Cream", hex: "#C87D7D" },
      { name: "Butter & Sage", hex: "#EED28E" },
    ],
    images: [
      "/products/bespoke-newborn-hamper-detail.jpg",
      "/products/rosebud-three-piece-set-detail.jpg",
    ],
    featured: false,
    isNew: true,
    madeToOrder: true,
    careNote: "Dust lightly with a dry soft brush or cool air; keep out of damp areas.",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(slug: CategorySlug): Product[] {
  return products.filter((p) => p.category === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = products.filter(
    (p) => p.category !== product.category && p.id !== product.id
  );
  return [...sameCategory, ...others].slice(0, limit);
}
