"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, LockKeyhole, ShoppingBag } from "lucide-react";
import { useState, type FormEvent } from "react";
import { formatPrice } from "@/data/products";
import { useCart } from "./cart-context";

type RazorpayPaymentResponse = {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
};

type RazorpayOptions = {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  notes: Record<string, string>;
  theme: { color: string };
  handler: (response: RazorpayPaymentResponse) => void;
  modal: { ondismiss: () => void };
};

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => { open: () => void };
  }
}

function loadRazorpay() {
  if (window.Razorpay) return Promise.resolve(true);

  return new Promise<boolean>((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-razorpay-checkout="true"]',
    );

    if (existing) {
      existing.addEventListener("load", () => resolve(true), { once: true });
      existing.addEventListener("error", () => resolve(false), { once: true });
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.dataset.razorpayCheckout = "true";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function CheckoutClient() {
  const { items, pricing, clearCart } = useCart();
  const [orderReference, setOrderReference] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handlePayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    const form = new FormData(event.currentTarget);
    const customer = {
      name: `${String(form.get("firstName") ?? "")} ${String(form.get("lastName") ?? "")}`.trim(),
      email: String(form.get("email") ?? ""),
      phone: String(form.get("phone") ?? ""),
      address: String(form.get("address") ?? ""),
      city: String(form.get("city") ?? ""),
      state: String(form.get("state") ?? ""),
      postalCode: String(form.get("postalCode") ?? ""),
    };
    const orderItems = items.map(({ product, quantity }) => ({
      slug: product.slug,
      quantity,
    }));

    try {
      const orderResponse = await fetch("/api/razorpay/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: orderItems }),
      });
      const order = await orderResponse.json();

      if (!orderResponse.ok) {
        throw new Error(order.error || "Unable to start payment.");
      }

      const loaded = await loadRazorpay();
      if (!loaded || !window.Razorpay) {
        throw new Error(
          "Razorpay Checkout could not load. Check your connection and try again.",
        );
      }

      const checkout = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "Aura Element",
        description: "Parfum-grade fragrances",
        order_id: order.orderId,
        prefill: {
          name: customer.name,
          email: customer.email,
          contact: customer.phone,
        },
        notes: {
          delivery_city: customer.city,
          delivery_state: customer.state,
        },
        theme: { color: "#17231b" },
        handler: (payment) => {
          void (async () => {
            try {
              const verifyResponse = await fetch("/api/razorpay/verify", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  ...payment,
                  items: orderItems,
                  customer,
                }),
              });
              const result = await verifyResponse.json();

              if (!verifyResponse.ok) {
                throw new Error(
                  result.error || "Payment verification failed.",
                );
              }

              setOrderReference(result.orderId);
              clearCart();
            } catch (verificationError) {
              setError(
                verificationError instanceof Error
                  ? `${verificationError.message} If money was debited, contact support with payment ID ${payment.razorpay_payment_id}.`
                  : "Payment verification failed. Please contact support.",
              );
            } finally {
              setSubmitting(false);
            }
          })();
        },
        modal: {
          ondismiss: () => {
            setSubmitting(false);
            setError("The payment window was closed before completion.");
          },
        },
      });

      checkout.open();
    } catch (paymentError) {
      setError(
        paymentError instanceof Error
          ? paymentError.message
          : "Unable to start payment.",
      );
      setSubmitting(false);
    }
  }

  if (orderReference) {
    return (
      <section className="checkout-success">
        <span className="checkout-success__icon">
          <Check size={30} />
        </span>
        <span className="eyebrow">Payment verified</span>
        <h1>Thank you. Your order is confirmed.</h1>
        <p>
          Your order reference is <strong>{orderReference}</strong>. Keep this
          for delivery support. Our team will contact you using the details
          provided at checkout.
        </p>
        <Link className="button button--dark" href="/products">
          Continue exploring
          <ArrowRight size={17} />
        </Link>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="checkout-empty">
        <ShoppingBag size={38} strokeWidth={1.3} />
        <h1>Your bag is empty.</h1>
        <p>Add a fragrance before heading to checkout.</p>
        <Link className="button button--dark" href="/products">
          Shop fragrances
          <ArrowRight size={17} />
        </Link>
      </section>
    );
  }

  return (
    <div className="checkout-layout">
      <div className="checkout-main">
        <div className="preview-notice">
          <LockKeyhole size={18} />
          <div>
            <strong>Secure Razorpay checkout</strong>
            <p>
              UPI, cards and other available payment methods are handled by
              Razorpay. Aura Element never sees your card details.
            </p>
          </div>
        </div>

        {error && <p className="admin-alert admin-alert--error">{error}</p>}

        <form onSubmit={handlePayment}>
          <section className="checkout-section">
            <span className="checkout-section__number">01</span>
            <div>
              <h2>Contact</h2>
              <div className="form-row">
                <label>
                  Email address
                  <input type="email" name="email" autoComplete="email" required />
                </label>
                <label>
                  Phone number
                  <input
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                  />
                </label>
              </div>
            </div>
          </section>

          <section className="checkout-section">
            <span className="checkout-section__number">02</span>
            <div>
              <h2>Delivery address</h2>
              <div className="form-row">
                <label>
                  First name
                  <input
                    type="text"
                    name="firstName"
                    autoComplete="given-name"
                    required
                  />
                </label>
                <label>
                  Last name
                  <input
                    type="text"
                    name="lastName"
                    autoComplete="family-name"
                    required
                  />
                </label>
              </div>
              <label>
                Street address
                <input
                  type="text"
                  name="address"
                  autoComplete="street-address"
                  required
                />
              </label>
              <div className="form-row form-row--three">
                <label>
                  City
                  <input
                    type="text"
                    name="city"
                    autoComplete="address-level2"
                    required
                  />
                </label>
                <label>
                  State
                  <input
                    type="text"
                    name="state"
                    autoComplete="address-level1"
                    required
                  />
                </label>
                <label>
                  PIN code
                  <input
                    type="text"
                    name="postalCode"
                    autoComplete="postal-code"
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    required
                  />
                </label>
              </div>
            </div>
          </section>

          <section className="checkout-section">
            <span className="checkout-section__number">03</span>
            <div>
              <h2>Payment</h2>
              <div className="payment-placeholder">
                <LockKeyhole size={20} />
                <p>
                  Continue to Razorpay to choose UPI, card or another available
                  payment method. Your order total is recalculated securely on
                  the server before payment.
                </p>
              </div>
              <button
                className="button button--dark button--full"
                type="submit"
                disabled={submitting}
              >
                {submitting
                  ? "Opening secure payment…"
                  : `Pay ${formatPrice(pricing.total)}`}
                <ArrowRight size={17} />
              </button>
            </div>
          </section>
        </form>
      </div>

      <aside className="checkout-summary">
        <h2>Order summary</h2>
        <div className="checkout-summary__items">
          {items.map(({ product, quantity }) => (
            <div key={product.slug}>
              <div className="checkout-summary__image">
                <Image
                  src={product.mainImage}
                  alt=""
                  fill
                  sizes="64px"
                />
                <span>{quantity}</span>
              </div>
              <div>
                <strong>{product.title}</strong>
                <p>{product.volume}</p>
              </div>
              <span>{formatPrice(product.salePrice * quantity)}</span>
            </div>
          ))}
        </div>
        <div className="checkout-summary__totals">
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
          <div className="checkout-summary__total">
            <strong>Total</strong>
            <strong>{formatPrice(pricing.total)}</strong>
          </div>
        </div>
      </aside>
    </div>
  );
}