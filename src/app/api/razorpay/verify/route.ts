import { NextResponse } from "next/server";
import { normalizeCustomer, priceOrder, type OrderItemInput } from "@/lib/order";
import {
  amountInPaise,
  razorpayRequest,
  razorpayServerConfigured,
  verifyRazorpaySignature,
} from "@/lib/razorpay";
import { getSupabaseAdminClient } from "@/lib/supabase/admin";

export const runtime = "nodejs";

type RazorpayOrder = {
  id: string;
  amount: number;
  currency: string;
  status: string;
};

export async function POST(request: Request) {
  if (!razorpayServerConfigured()) {
    return NextResponse.json(
      { error: "Razorpay is not configured." },
      { status: 503 },
    );
  }

  try {
    const body = (await request.json()) as {
      razorpay_order_id?: string;
      razorpay_payment_id?: string;
      razorpay_signature?: string;
      items?: OrderItemInput[];
      customer?: unknown;
    };

    const orderId = String(body.razorpay_order_id ?? "");
    const paymentId = String(body.razorpay_payment_id ?? "");
    const signature = String(body.razorpay_signature ?? "");

    if (!orderId || !paymentId || !signature) {
      return NextResponse.json(
        { error: "Payment verification details are incomplete." },
        { status: 400 },
      );
    }

    if (!verifyRazorpaySignature(orderId, paymentId, signature)) {
      return NextResponse.json(
        { error: "Payment signature verification failed." },
        { status: 400 },
      );
    }

    const { lines, pricing } = await priceOrder(body.items ?? []);
    const order = await razorpayRequest<RazorpayOrder>(
      `/orders/${encodeURIComponent(orderId)}`,
    );

    if (
      order.amount !== amountInPaise(pricing.total) ||
      order.currency !== "INR"
    ) {
      return NextResponse.json(
        { error: "The paid amount does not match the order total." },
        { status: 400 },
      );
    }

    if (order.status !== "paid") {
      return NextResponse.json(
        { error: "Razorpay has not marked this order as paid." },
        { status: 400 },
      );
    }

    const customer = normalizeCustomer(body.customer);
    const orderItems = lines.map(({ product, quantity }) => ({
      slug: product.slug,
      title: product.title,
      quantity,
      price: product.salePrice,
    }));

    let reference = orderId;
    const supabaseAdmin = getSupabaseAdminClient();

    if (supabaseAdmin) {
      const { data, error } = await supabaseAdmin
        .from("orders")
        .insert({
          razorpay_order_id: orderId,
          razorpay_payment_id: paymentId,
          customer,
          items: orderItems,
          subtotal: pricing.subtotal,
          bundle_discount: pricing.bundleDiscount,
          delivery_fee: pricing.deliveryFee,
          total: pricing.total,
          currency: "INR",
          status: "paid",
        })
        .select("id")
        .single();

      if (error) {
        console.error("Payment verified but order storage failed:", error.message);
      } else if (data?.id) {
        reference = data.id as string;
      }
    }

    return NextResponse.json({
      success: true,
      orderId: reference,
      paymentId,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to verify the payment.",
      },
      { status: 400 },
    );
  }
}