import "server-only";

import { cache } from "react";
import { products as fallbackProducts, type Product } from "@/data/products";
import { rowToProduct, type ProductRow } from "./product-mapper";
import { getSupabaseServerClient } from "./supabase/server";

export const getAllProducts = cache(async (): Promise<Product[]> => {
  const supabase = getSupabaseServerClient();
  if (!supabase) return fallbackProducts;

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("Unable to load products from Supabase:", error.message);
    return fallbackProducts;
  }

  const products = ((data ?? []) as ProductRow[]).map(rowToProduct);
  return products.length > 0 ? products : fallbackProducts;
});

export const getProductBySlug = cache(async (slug: string) => {
  const products = await getAllProducts();
  return products.find((product) => product.slug === slug);
});