import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

export async function POST(req: NextRequest) {
  const { plan } = await req.json();
  const secretKey = process.env.STRIPE_SECRET_KEY;

  if (!secretKey) {
    return NextResponse.json(
      { error: "Stripe is not configured. Add STRIPE_SECRET_KEY to enable checkout." },
      { status: 400 }
    );
  }

  const stripe = new Stripe(secretKey, { apiVersion: "2024-06-20" });

  const priceId =
    plan === "pro"
      ? process.env.STRIPE_PRICE_ID_PRO
      : process.env.STRIPE_PRICE_ID_PAYG;

  if (!priceId) {
    return NextResponse.json(
      { error: "Missing Stripe price ID for the selected plan." },
      { status: 400 }
    );
  }

  const session = await stripe.checkout.sessions.create({
    mode: plan === "pro" ? "subscription" : "payment",
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:8754"}/?success=1`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:8754"}/?canceled=1`,
  });

  return NextResponse.json({ url: session.url });
}
