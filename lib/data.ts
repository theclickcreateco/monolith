export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  description: string;
  colors: string[];
  sizes?: string[];
  images: string[];
  category: string;
  tags: string[];
  isLimited?: boolean;
}

export const products: Product[] = [
  {
    id: "prod_001",
    slug: "structured-wool-overcoat",
    name: "Structured Wool Overcoat",
    price: 1240.0,
    description: "Charcoal Grey. Italian virgin wool with a tailored architectural silhouette and silk lining.",
    colors: ["Onyx Black", "Charcoal Grey"],
    sizes: ["46", "48", "50", "52"],
    images: [
      "/images/wool-overcoat-main.jpg",
      "/images/wool-coat-detail.jpg",
      "/images/wool-coat-full.jpg",
      "/images/wool-coat-side.jpg",
      "/images/wool-coat-gallery.jpg",
      "/images/wool-coat-interior.jpg"
    ],
    category: "Outerwear",
    tags: ["New Arrival", "Limited"],
    isLimited: true
  },
  {
    id: "prod_002",
    slug: "cashmere-mock-neck",
    name: "Cashmere Mock Neck",
    price: 680.0,
    description: "Minimalist pure cashmere knit with delicate ribbed collar detailing. A winter staple.",
    colors: ["Stone Gray", "Ivory"],
    sizes: ["S", "M", "L", "XL"],
    images: [
      "/images/cashmere-mock-neck.jpg",
      "/images/cashmere-sweater.jpg",
      "/images/ivory-sweater.jpg"
    ],
    category: "Knitwear",
    tags: ["New Arrival"]
  },
  {
    id: "prod_003",
    slug: "architecture-boot",
    name: "Architecture Boot",
    price: 895.0,
    description: "Artisanal black leather boots with a distinct square toe design. Built for permanence.",
    colors: ["Matte Noir"],
    sizes: ["40", "41", "42", "43", "44"],
    images: [
      "/images/architecture-boot.jpg"
    ],
    category: "Footwear",
    tags: ["New Arrival"]
  },
  {
    id: "prod_004",
    slug: "tonal-suede-loafers",
    name: "Tonal Suede Loafers",
    price: 580.0,
    description: "Sand Beige. Hand-finished suede with a stacked leather sole. Minimalist construction.",
    colors: ["Sand Beige"],
    sizes: ["40", "41", "42", "43", "44"],
    images: [
      "/images/suede-loafers.jpg"
    ],
    category: "Footwear",
    tags: ["Archive"]
  },
  {
    id: "prod_005",
    slug: "leather-sneakers",
    name: "Monolith Leather Sneaker",
    price: 490.0,
    description: "Minimalist high-end leather sneakers displayed on a sleek marble plinth.",
    colors: ["Bone White", "Onyx Black"],
    sizes: ["40", "41", "42", "43", "44"],
    images: [
      "/images/leather-sneakers.jpg"
    ],
    category: "Footwear",
    tags: ["Core"]
  },
  {
    id: "prod_006",
    slug: "silk-draped-garment",
    name: "Draped Silk Tunic",
    price: 540.0,
    description: "Flowing asymmetrical tunic crafted from heavy raw silk.",
    colors: ["Beige", "Bone"],
    sizes: ["S", "M", "L"],
    images: [
      "/images/silk-garment.jpg"
    ],
    category: "Ready-to-Wear",
    tags: ["Editorial"]
  },
  {
    id: "prod_007",
    slug: "charcoal-heavy-trousers",
    name: "Heavy Twill Trousers",
    price: 420.0,
    description: "High-waist charcoal trousers made of heavy twill fabric with clean architectural lines.",
    colors: ["Charcoal"],
    sizes: ["30", "32", "34", "36"],
    images: [
      "/images/charcoal-trousers.jpg",
      "/images/denim-trousers.jpg"
    ],
    category: "Bottoms",
    tags: ["Core"]
  },
  {
    id: "prod_008",
    slug: "technical-trench-coat",
    name: "Technical Trench",
    price: 1150.0,
    description: "Monochromatic technical trench coat in a muted sage green.",
    colors: ["Sage Green"],
    sizes: ["46", "48", "50", "52"],
    images: [
      "/images/trench-coat.jpg"
    ],
    category: "Outerwear",
    tags: ["Archive"]
  },
  {
    id: "prod_009",
    slug: "architectural-linen-shirt",
    name: "Architectural Linen Shirt",
    price: 380.0,
    description: "Black architectural linen shirt with an oversized, relaxed fit.",
    colors: ["Black"],
    sizes: ["S", "M", "L"],
    images: [
      "/images/linen-shirt.jpg"
    ],
    category: "Ready-to-Wear",
    tags: ["Summer Archive"]
  },
  {
    id: "prod_010",
    slug: "geometric-silver-ring",
    name: "Geometric Silver Ring",
    price: 240.0,
    description: "Minimalist silver ring with clean geometric design and brushed finish.",
    colors: ["Silver"],
    sizes: ["S", "M", "L"],
    images: [
      "/images/silver-ring.jpg"
    ],
    category: "Accessories",
    tags: ["Jewelry"]
  },
  {
    id: "prod_011",
    slug: "matte-chelsea-boots",
    name: "Matte Chelsea Boots",
    price: 760.0,
    description: "Luxury leather chelsea boots in a deep matte black finish.",
    colors: ["Matte Black"],
    sizes: ["40", "41", "42", "43", "44"],
    images: [
      "/images/chelsea-boots.jpg"
    ],
    category: "Footwear",
    tags: ["Core"]
  }
];

export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return products.find(p => p.slug === slug);
}
