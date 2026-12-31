"use client";

import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { formatPrice, type Product } from "@/data/products";
import { useCart } from "./cart-context";

export function PurchasePanel({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addItem, openCart } = useCart();
  const router = useRouter();

  function addToBag() {
    addItem(product, quantity);
    openCart();
  }

  function buyNow() {
    addItem(product, quantity);
    router.push("/checkout");
  }

  return (
    <div className="purchase-panel">
      <div className="purchase-panel__quantity">
        <span>Quantity</span>
        <div className="quantity-control">
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            aria-label="Decrease quantity"
          >
            <Minus size={15} />
          </button>
          <span aria-live="polite">{quantity}</span>
          <button
            type="button"
            onClick={() => setQuantity((value) => Math.min(10, value + 1))}
            aria-label="Increase quantity"
          >
            <Plus size={15} />
          </button>
        </div>
      </div>

      <button
        className="button button--outline button--full"
        type="button"
        onClick={addToBag}
        disabled={!product.inStock}
      >
        <ShoppingBag size={17} />
        {product.inStock ? "Add to bag" : "Currently sold out"}
      </button>
      <button
        className="button button--dark button--full"
        type="button"
        onClick={buyNow}
        disabled={!product.inStock}
      >
        Buy now · {formatPrice(product.salePrice * quantity)}
      </button>
    </div>
  );
}