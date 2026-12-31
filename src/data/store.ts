import type { Product } from "./products";

export const store = {
  bundleQuantity: 2,
  bundlePrice: 1199,
  singleBottleDeliveryFee: 70,
  freeDeliveryFromQuantity: 2,
  currency: "INR",
  offerLabel: "Any 2 for ₹1,199",
};

export type CartLine = {
  product: Product;
  quantity: number;
};

export type CartPricing = {
  subtotal: number;
  bundleDiscount: number;
  deliveryFee: number;
  total: number;
  totalQuantity: number;
  savings: number;
};

export function calculatePricing(lines: CartLine[]): CartPricing {
  const eligibleUnits: number[] = [];
  let subtotal = 0;
  let mrpTotal = 0;
  let totalQuantity = 0;

  for (const line of lines) {
    const { product, quantity } = line;
    if (!product || quantity < 1) continue;

    subtotal += product.salePrice * quantity;
    mrpTotal += product.mrpPrice * quantity;
    totalQuantity += quantity;

    if (product.bundleEligible) {
      for (let index = 0; index < quantity; index += 1) {
        eligibleUnits.push(product.salePrice);
      }
    }
  }

  eligibleUnits.sort((a, b) => b - a);
  let bundleSubtotal = 0;
  let index = 0;

  while (index < eligibleUnits.length) {
    if (index + 1 < eligibleUnits.length) {
      bundleSubtotal += Math.min(
        store.bundlePrice,
        eligibleUnits[index] + eligibleUnits[index + 1],
      );
      index += 2;
    } else {
      bundleSubtotal += eligibleUnits[index];
      index += 1;
    }
  }

  const nonEligibleSubtotal =
    subtotal - eligibleUnits.reduce((sum, price) => sum + price, 0);
  const discountedSubtotal = nonEligibleSubtotal + bundleSubtotal;
  const deliveryFee =
    totalQuantity === 0 || totalQuantity >= store.freeDeliveryFromQuantity
      ? 0
      : store.singleBottleDeliveryFee;

  return {
    subtotal,
    bundleDiscount: subtotal - discountedSubtotal,
    deliveryFee,
    total: discountedSubtotal + deliveryFee,
    totalQuantity,
    savings: mrpTotal - discountedSubtotal,
  };
}