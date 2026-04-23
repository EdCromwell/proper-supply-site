export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  collection: string;
  collectionSlug: string;
  badge?: string;
  description: string;
  details: string[];
  sizes: string[];
  isNew?: boolean;
  isBestseller?: boolean;
}

export const products: Product[] = [
  {
    id: "p1",
    slug: "pacific-hoodie",
    name: "Pacific Washed Hoodie",
    price: 89,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
    images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80"],
    category: "Tops",
    collection: "Apparel",
    collectionSlug: "apparel",
    badge: "Bestseller",
    description:
      "Heavyweight 400gsm fleece, enzyme-washed for that perfectly broken-in feel. Oversized fit with a kangaroo pocket and ribbed cuffs.",
    details: [
      "400gsm heavyweight fleece",
      "Enzyme-washed for vintage feel",
      "Oversized unisex fit",
      "Kangaroo pocket",
      "100% organic cotton",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    isBestseller: true,
  },
  {
    id: "p2",
    slug: "wave-5panel-cap",
    name: "Wave 5-Panel Cap",
    price: 42,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c334e67a?w=800&q=80",
    images: ["https://images.unsplash.com/photo-1588850561407-ed78c334e67a?w=800&q=80"],
    category: "Accessories",
    collection: "Accessories",
    collectionSlug: "accessories",
    badge: "New",
    description:
      "Washed twill 5-panel with embroidered wave logo. Unstructured low-profile with a snap closure — the cap you'll reach for every day.",
    details: [
      "Washed twill construction",
      "Embroidered wave logo",
      "Unstructured low-profile",
      "Snap closure, one size fits most",
    ],
    sizes: ["One Size"],
    isNew: true,
  },
  {
    id: "p3",
    slug: "golden-state-tee",
    name: "Golden State Tee",
    price: 54,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    images: ["https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80"],
    category: "Tops",
    collection: "Apparel",
    collectionSlug: "apparel",
    badge: "New",
    description:
      "Heavyweight 6oz cotton tee with a vintage sun-and-wave screen print. Slightly boxy fit, pre-washed to reduce shrinkage.",
    details: [
      "6oz heavyweight cotton",
      "Vintage screen print",
      "Pre-washed boxy fit",
      "Ribbed crewneck",
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    isNew: true,
  },
  {
    id: "p4",
    slug: "saltwater-boardshorts",
    name: "Saltwater Boardshorts",
    price: 78,
    image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&q=80",
    images: ["https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=800&q=80"],
    category: "Bottoms",
    collection: "Apparel",
    collectionSlug: "apparel",
    description:
      "4-way stretch performance boardshorts with a subtle topo-wave print. Quick-dry fabric, lace-up closure, side pocket.",
    details: [
      "4-way stretch performance fabric",
      "Quick-dry technology",
      "Lace-up closure with side pocket",
      "Subtle topo-wave print",
    ],
    sizes: ["28", "30", "32", "34", "36", "38"],
  },
  {
    id: "p5",
    slug: "malibu-sunglasses",
    name: "Malibu Polarized Shades",
    price: 115,
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800&q=80",
    images: ["https://images.unsplash.com/photo-1603487742131-4160ec999306?w=800&q=80"],
    category: "Accessories",
    collection: "Accessories",
    collectionSlug: "accessories",
    badge: "Trending",
    description:
      "Retro-inspired tortoiseshell frames with polarized amber lenses. TAC polarized lenses block 99.9% of UV rays.",
    details: [
      "Tortoiseshell acetate frames",
      "Polarized amber TAC lenses",
      "99.9% UV protection",
      "Includes microfiber pouch",
    ],
    sizes: ["One Size"],
  },
  {
    id: "p6",
    slug: "coastal-tote",
    name: "Coastal Waxed Tote",
    price: 68,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    images: ["https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80"],
    category: "Bags",
    collection: "Accessories",
    collectionSlug: "accessories",
    description:
      "Heavy waxed canvas tote with embroidered wave logo. Reinforced handles, interior zip pocket, fits a 15\" laptop.",
    details: [
      "Heavy waxed canvas",
      "Embroidered wave logo",
      "Interior zip pocket",
      "Fits 15\" laptop",
      "Reinforced handles",
    ],
    sizes: ["One Size"],
  },
  {
    id: "p7",
    slug: "dusk-coach-jacket",
    name: "Dusk Coach Jacket",
    price: 148,
    originalPrice: 185,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
    images: ["https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80"],
    category: "Outerwear",
    collection: "Apparel",
    collectionSlug: "apparel",
    badge: "Sale",
    description:
      "Washed olive coach jacket with embroidered wave chest logo. Snap closure, elastic cuffs and hem, two side pockets.",
    details: [
      "Washed cotton twill",
      "Embroidered wave logo",
      "Snap button closure",
      "Elastic cuffs and hem",
      "Two side pockets",
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
  },
];

export const collections = [
  {
    slug: "apparel",
    name: "Apparel",
    description: "Tops, bottoms, and outerwear built for the coast.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80",
  },
  {
    slug: "accessories",
    name: "Accessories",
    description: "Caps, shades, bags, and everything in between.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCollection(collectionSlug: string) {
  return products.filter((p) => p.collectionSlug === collectionSlug);
}
