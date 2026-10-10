import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createRazorpayOrder, RAZORPAY_KEY_ID } from "@/lib/razorpay";

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser(req);
    if (!user) {
      return NextResponse.json(
        { error: "Operative authentication required. Please sign in to your account before proceeding to payment." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { items, promoCode } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "No items in payload." }, { status: 400 });
    }

    const subtotal = items.reduce(
      (acc: number, item: { price: number; quantity: number }) => acc + item.price * item.quantity,
      0
    );

    const isSixSeven = promoCode && typeof promoCode === "string" && promoCode.trim().toUpperCase() === "SIXSEVEN";
    
    let shippingFee = subtotal >= 1999 ? 0 : 199;
    let discount = subtotal >= 20000 ? 1000 : 0;
    let finalAmount = subtotal + shippingFee - discount;

    // SIXSEVEN Promo Code Override: Exactly ₹3
    if (isSixSeven) {
      finalAmount = 3;
    }

    const receiptId = `rcpt_${Date.now()}`;
    const razorpayOrder = await createRazorpayOrder(finalAmount, receiptId, {
      userId: user?.id || "guest",
      promoCode: isSixSeven ? "SIXSEVEN" : "NONE",
      itemCount: items.length.toString(),
    });

    return NextResponse.json({
      success: true,
      key: RAZORPAY_KEY_ID,
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount, // in paise
      currency: "INR",
      amountFormatted: `₹${finalAmount.toLocaleString("en-IN")}`,
    });
  } catch (error) {
    console.error("Razorpay order creation error:", error);
    return NextResponse.json(
      { error: "Failed to initialize encrypted Razorpay gateway order." },
      { status: 500 }
    );
  }
}
