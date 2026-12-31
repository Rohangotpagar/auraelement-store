import type { Product, ProductNotes } from "@/data/products";

export type ProductRow = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  short_description: string;
  description: string;
  mrp_price: number;
  sale_price: number;
  main_image: string;
  secondary_image: string;
  gallery: string[];
  concentration: number;
  volume: string;
  longevity: string;
  gender: string;
  mood: string;
  notes: ProductNotes;
  bundle_eligible: boolean;
  in_stock: boolean;
  created_at?: string;
  updated_at?: string;
};

export function rowToProduct(row: ProductRow): Product {
  const mood = ["Fresh", "Bold", "Floral", "Tropical"].includes(row.mood)
    ? (row.mood as Product["mood"])
    : "Fresh";

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    tagline: row.tagline,
    shortDescription: row.short_description,
    description: row.description,
    mrpPrice: Number(row.mrp_price),
    salePrice: Number(row.sale_price),
    mainImage: row.main_image,
    secondaryImage: row.secondary_image,
    gallery: Array.isArray(row.gallery) ? row.gallery : [],
    concentration: Number(row.concentration),
    volume: row.volume,
    longevity: row.longevity,
    gender: "Unisex",
    mood,
    notes: {
      top: Array.isArray(row.notes?.top) ? row.notes.top : [],
      heart: Array.isArray(row.notes?.heart) ? row.notes.heart : [],
      base: Array.isArray(row.notes?.base) ? row.notes.base : [],
    },
    bundleEligible: Boolean(row.bundle_eligible),
    inStock: Boolean(row.in_stock),
  };
}

export function productToRow(product: Product) {
  return {
    slug: product.slug,
    title: product.title,
    tagline: product.tagline,
    short_description: product.shortDescription,
    description: product.description,
    mrp_price: product.mrpPrice,
    sale_price: product.salePrice,
    main_image: product.mainImage,
    secondary_image: product.secondaryImage,
    gallery: product.gallery,
    concentration: product.concentration,
    volume: product.volume,
    longevity: product.longevity,
    gender: product.gender,
    mood: product.mood,
    notes: product.notes,
    bundle_eligible: product.bundleEligible,
    in_stock: product.inStock,
  };
}