import { NextResponse } from "next/server";
import { priceOrder, type OrderItemInput } from "@/lib/order";
import {
  amountInPaise,
  getRazorpayCredentials,
  razorpayRequest,
  razorpayServerConfigured,
} from "@/lib/razorpay";

export const runtime = "nodejs";

type RazorpayOrder = {
  id: string;
  amount: number;
  currency: string;
};

export async function POST(request: Request) {
  if (!razorpayServerConfigured()) {
    return NextResponse.json(
      {
        error:
          "Razorpay is not configured yet. Add the test API keys to enable checkout.",
      },
      { status: 503 },
    );
  }

  try {
    const body = (await request.json()) as { items?: OrderItemInput[] };
    const { pricing } = await priceOrder(body.items ?? []);
    const { keyId } = getRazorpayCredentials();

    const order = await razorpayRequest<RazorpayOrder>("/orders", {
      method: "POST",
      body: JSON.stringify({
        amount: amountInPaise(pricing.total),
        currency: "INR",
        receipt: `ae_${Date.now()}`,
        notes: {
          source: "aura-element-store",
        },
      }),
    });

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId,
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to create the payment order.",
      },
      { status: 400 },
    );
  }
}