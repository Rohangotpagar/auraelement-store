import "server-only";

import { calculatePricing, type CartLine } from "@/data/store";
import { getAllProducts } from "./products";

export type OrderItemInput = {
  slug: string;
  quantity: number;
};

export async function priceOrder(inputs: OrderItemInput[]) {
  if (!Array.isArray(inputs) || inputs.length === 0) {
    throw new Error("Your bag is empty.");
  }

  const products = await getAllProducts();
  const lines: CartLine[] = [];

  for (const input of inputs) {
    if (
      !input ||
      typeof input.slug !== "string" ||
      !Number.isInteger(input.quantity) ||
      input.quantity < 1 ||
      input.quantity > 20
    ) {
      throw new Error("The order contains an invalid item or quantity.");
    }

    const product = products.find((item) => item.slug === input.slug);
    if (!product) {
      throw new Error(`Product ${input.slug} is no longer available.`);
    }
    if (!product.inStock) {
      throw new Error(`${product.title} is currently out of stock.`);
    }

    lines.push({ product, quantity: input.quantity });
  }

  const pricing = calculatePricing(lines);
  if (pricing.total <= 0) {
    throw new Error("The order total is invalid.");
  }

  return { lines, pricing };
}

export function normalizeCustomer(value: unknown) {
  const customer = (value ?? {}) as Record<string, unknown>;
  const text = (key: string, max = 160) =>
    String(customer[key] ?? "").trim().slice(0, max);

  return {
    name: text("name", 120),
    email: text("email", 160),
    phone: text("phone", 30),
    address: text("address", 300),
    city: text("city", 80),
    state: text("state", 80),
    postalCode: text("postalCode", 12),
  };
}