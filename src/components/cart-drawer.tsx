"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from "lucide-react";
import { useEffect } from "react";
import { formatPrice } from "@/data/products";
import { useCart } from "./cart-context";

export function CartDrawer() {
  const {
    items,
    pricing,
    isCartOpen,
    closeCart,
    removeItem,
    updateQuantity,
  } = useCart();

  useEffect(() => {
    if (!isCartOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const quantityToBundle = pricing.totalQuantity % 2;

  return (
    <div className="cart-layer">
      <button
        className="cart-layer__backdrop"
        type="button"
        aria-label="Close shopping bag"
        onClick={closeCart}
      />
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
      >
        <div className="cart-drawer__header">
          <div>
            <span className="eyebrow">Your selection</span>
            <h2>Shopping bag</h2>
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={closeCart}
            aria-label="Close shopping bag"
          >
            <X size={22} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="cart-drawer__empty">
            <ShoppingBag size={36} strokeWidth={1.3} />
            <h3>Your bag is waiting</h3>
            <p>Find a fragrance that feels like you.</p>
            <Link className="button button--dark" href="/products" onClick={closeCart}>
              Explore fragrances
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-drawer__offer">
              <Truck size={18} />
              <p>
                {pricing.totalQuantity >= 2
                  ? "Bundle pricing and free delivery applied."
                  : "Add one more eligible fragrance to get any 2 for ₹1,199."}
              </p>
            </div>

            <div className="cart-drawer__items">
              {items.map(({ product, quantity }) => (
                <article className="cart-item" key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="cart-item__image"
                    onClick={closeCart}
                  >
                    <Image
                      src={product.mainImage}
                      alt={product.title}
                      fill
                      sizes="96px"
                    />
                  </Link>
                  <div className="cart-item__content">
                    <div className="cart-item__heading">
                      <div>
                        <h3>
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={closeCart}
                          >
                            {product.title}
                          </Link>
                        </h3>
                        <p>
                          {product.volume} · {product.mood}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(product.slug)}
                        aria-label={`Remove ${product.title}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="cart-item__bottom">
                      <div className="quantity-control quantity-control--small">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.slug, quantity - 1)
                          }
                          aria-label={`Decrease ${product.title} quantity`}
                        >
                          <Minus size={13} />
                        </button>
                        <span>{quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(product.slug, quantity + 1)
                          }
                          aria-label={`Increase ${product.title} quantity`}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <strong>
                        {formatPrice(product.salePrice * quantity)}
                      </strong>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="cart-drawer__summary">
              <div>
                <span>Subtotal</span>
                <span>{formatPrice(pricing.subtotal)}</span>
              </div>
              {pricing.bundleDiscount > 0 && (
                <div className="is-discount">
                  <span>Bundle offer</span>
                  <span>−{formatPrice(pricing.bundleDiscount)}</span>
                </div>
              )}
              <div>
                <span>Delivery</span>
                <span>
                  {pricing.deliveryFee === 0
                    ? "Free"
                    : formatPrice(pricing.deliveryFee)}
                </span>
              </div>
              <div className="cart-drawer__total">
                <strong>Total</strong>
                <strong>{formatPrice(pricing.total)}</strong>
              </div>
              {pricing.savings > 0 && (
                <p className="cart-drawer__savings">
                  You save {formatPrice(pricing.savings)} on this order.
                </p>
              )}
              <Link
                className="button button--dark button--full"
                href="/checkout"
                onClick={closeCart}
              >
                Checkout
                <ArrowRight size={17} />
              </Link>
              <button
                className="text-button"
                type="button"
                onClick={closeCart}
              >
                Continue shopping
              </button>
              {quantityToBundle === 1 && pricing.totalQuantity > 0 && (
                <p className="cart-drawer__hint">
                  One more bottle unlocks the two-for-₹1,199 offer.
                </p>
              )}
            </div>
          </>
        )}
      </aside>
    </div>
  );
}