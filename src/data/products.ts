/**
 * Editable product catalog.
 *
 * To add a product, copy an existing object and give it a unique id and slug.
 * Its product page, metadata, related-product links and sitemap entry are
 * generated automatically. Store-wide offer settings live in data/store.ts.
 */
export type ProductNotes = {
  top: string[];
  heart: string[];
  base: string[];
};

export type Product = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  shortDescription: string;
  description: string;
  mrpPrice: number;
  salePrice: number;
  mainImage: string;
  secondaryImage: string;
  gallery: string[];
  concentration: number;
  volume: string;
  longevity: string;
  gender: "Unisex";
  mood: "Fresh" | "Bold" | "Floral" | "Tropical";
  notes: ProductNotes;
  bundleEligible: boolean;
  inStock: boolean;
};

export const products: Product[] = [
  {
    id: "1",
    slug: "ocean-rush",
    title: "Ocean Rush",
    tagline: "Tides of confidence",
    shortDescription: "Bergamot, lavender and cedarwood with a cool marine edge.",
    description:
      "A crisp, electric fusion of bergamot, lavender and cedarwood. Ocean Rush is a high-persistence apparel perfume designed to bond with fabric fibres for a powerful, sophisticated aura that lasts. Fresh, clean and commanding.",
    mrpPrice: 1199,
    salePrice: 799,
    mainImage: "https://i.postimg.cc/5y5wKm3G/OCEAN-RUSH-s.jpg",
    secondaryImage:
      "https://i.postimg.cc/RhHNg17M/aura-element-ocean-rush-perfume-model-lifestyle-jpg-png.jpg",
    gallery: [
      "https://i.postimg.cc/5y5wKm3G/OCEAN-RUSH-s.jpg",
      "https://i.postimg.cc/kGbBTNQg/aura-element-ocean-rush-scent-script-story-jpg.jpg",
      "https://i.postimg.cc/Wzkh5mG4/aura-element-ocean-rush-fragrance-profile-notes-jpg.jpg",
      "https://i.postimg.cc/VvCdK9q6/aura-element-ocean-rush-perfume-ingredients-breakdown-jpg.jpg",
      "https://i.postimg.cc/RhHNg17M/aura-element-ocean-rush-perfume-model-lifestyle-jpg-png.jpg",
    ],
    concentration: 25,
    volume: "50 ml",
    longevity: "14+ hours",
    gender: "Unisex",
    mood: "Fresh",
    notes: {
      top: ["Lavender", "Bergamot", "Pink Pepper"],
      heart: ["Violet Leaf", "Water Lily", "Jasmine"],
      base: ["Musk", "Cedar", "Moss"],
    },
    bundleEligible: true,
    inStock: true,
  },
  {
    id: "2",
    slug: "primal-storm",
    title: "Primal Storm",
    tagline: "Raw. Unfiltered. Unafraid.",
    shortDescription: "Spiced woods, vetiver and patchouli with a bold presence.",
    description:
      "An intense, aromatic woody fusion with a fresh spicy bite. Primal Storm is a bold apparel perfume engineered for maximum sillage and raw energy on fabric.",
    mrpPrice: 1199,
    salePrice: 799,
    mainImage:
      "https://i.postimg.cc/G2BPG5p0/aura-element-primal-storm-luxury-fragrance-bottle-jpg.jpg",
    secondaryImage:
      "https://i.postimg.cc/wB4ctp9q/aura-element-primal-storm-perfume-model-lifestyle-jpg-png.jpg",
    gallery: [
      "https://i.postimg.cc/G2BPG5p0/aura-element-primal-storm-luxury-fragrance-bottle-jpg.jpg",
      "https://i.postimg.cc/W3DmgH4j/aura-element-primal-storm-scent-script-story-jpg.jpg",
      "https://i.postimg.cc/5tKqHVf2/aura-element-primal-storm-fragrance-profile-notes-jpg.jpg",
      "https://i.postimg.cc/SK17XhmN/aura-element-primal-storm-perfume-ingredients-breakdown-jpg.jpg",
      "https://i.postimg.cc/wB4ctp9q/aura-element-primal-storm-perfume-model-lifestyle-jpg-png.jpg",
    ],
    concentration: 25,
    volume: "50 ml",
    longevity: "14+ hours",
    gender: "Unisex",
    mood: "Bold",
    notes: {
      top: ["Italian Bergamot", "Pink Pepper", "Lavender"],
      heart: ["Vetiver Haiti", "Geranium Egypt", "Sichuan Pepper"],
      base: ["Patchouli", "Cedarwood", "Madagascar Vanilla"],
    },
    bundleEligible: true,
    inStock: true,
  },
  {
    id: "3",
    slug: "velvet-blossom",
    title: "Velvet Blossom",
    tagline: "Softness is strength",
    shortDescription: "Pear blossom, red berries and warm brown sugar.",
    description:
      "An elegant, sweet embrace of pear blossom, red berries and Italian mandarin. Velvet Blossom is a high-persistence apparel perfume that leaves a sophisticated, soft and undeniable trail.",
    mrpPrice: 1199,
    salePrice: 799,
    mainImage:
      "https://i.postimg.cc/vHvngsvJ/aura-element-velvet-blossom-perfume-for-clothing-bottle-jpg.jpg",
    secondaryImage:
      "https://i.postimg.cc/ZKLNBSct/aura-element-velvet-blossom-perfume-model-lifestyle-jpg-png.jpg",
    gallery: [
      "https://i.postimg.cc/vHvngsvJ/aura-element-velvet-blossom-perfume-for-clothing-bottle-jpg.jpg",
      "https://i.postimg.cc/L861jbCK/aura-element-velvet-blossom-scent-script-story-jpg.jpg",
      "https://i.postimg.cc/RVTt6BTj/aura-element-velvet-blossom-fragrance-profile-notes-jpg.jpg",
      "https://i.postimg.cc/rF940k97/aura-element-velvet-blossom-perfume-ingredients-breakdown-jpg.jpg",
      "https://i.postimg.cc/ZKLNBSct/aura-element-velvet-blossom-perfume-model-lifestyle-jpg-png.jpg",
    ],
    concentration: 25,
    volume: "50 ml",
    longevity: "14+ hours",
    gender: "Unisex",
    mood: "Floral",
    notes: {
      top: ["Pear Blossom", "Red Berries", "Italian Mandarin"],
      heart: ["White Gardenia", "Jasmine Absolute", "Frangipani"],
      base: ["Brown Sugar", "Patchouli", "Musk"],
    },
    bundleEligible: true,
    inStock: true,
  },
  {
    id: "4",
    slug: "rio-glow",
    title: "Rio Glow",
    tagline: "Golden hour, bottled",
    shortDescription: "Passionfruit, pineapple and vanilla orchid with a sunny finish.",
    description:
      "A vibrant, tropical escape featuring passionfruit, pineapple and vanilla orchid. Rio Glow is an exotic unisex apparel perfume that captures the warmth of a summer sunset. Fresh, fruity and undeniably radiant.",
    mrpPrice: 1199,
    salePrice: 799,
    mainImage:
      "https://i.postimg.cc/W12MX34f/aura-element-rio-glow-long-lasting-perfume-bottle-jpg.jpg",
    secondaryImage:
      "https://i.postimg.cc/nhHv0zLW/aura-element-rio-glow-perfume-model-lifestyle-jpg-png.jpg",
    gallery: [
      "https://i.postimg.cc/W12MX34f/aura-element-rio-glow-long-lasting-perfume-bottle-jpg.jpg",
      "https://i.postimg.cc/t4Xh2TTb/aura-element-rio-glow-scent-script-story-jpg.jpg",
      "https://i.postimg.cc/sgVpwX2N/aura-element-rio-glow-fragrance-profile-notes-jpg.jpg",
      "https://i.postimg.cc/0y8pcQNF/aura-element-rio-glow-perfume-ingredients-breakdown-jpg.jpg",
      "https://i.postimg.cc/nhHv0zLW/aura-element-rio-glow-perfume-model-lifestyle-jpg-png.jpg",
    ],
    concentration: 25,
    volume: "50 ml",
    longevity: "14+ hours",
    gender: "Unisex",
    mood: "Tropical",
    notes: {
      top: ["Passionfruit", "Grapefruit", "Pineapple"],
      heart: ["Peony", "Vanilla Orchid", "Jasmine"],
      base: ["Musk", "Woody Notes", "Oakmoss"],
    },
    bundleEligible: true,
    inStock: true,
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getRelatedProducts(slug: string, limit = 3) {
  return products.filter((product) => product.slug !== slug).slice(0, limit);
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function discountPercent(product: Product) {
  return Math.round(
    ((product.mrpPrice - product.salePrice) / product.mrpPrice) * 100,
  );
}