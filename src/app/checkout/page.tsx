import type { Metadata } from "next";
import { CheckoutClient } from "@/components/checkout-client";

export const metadata: Metadata = {
  title: "Checkout",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutPage() {
  return (
    <>
      <section className="checkout-hero">
        <span className="eyebrow">Almost yours</span>
        <h1>Checkout</h1>
      </section>
      <CheckoutClient />
    </>
  );
}