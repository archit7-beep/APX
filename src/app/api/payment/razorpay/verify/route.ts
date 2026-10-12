import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { readDb, writeDb, Order, OrderItem } from "@/lib/db";
import { verifyPaymentSignature } from "@/lib/razorpay";
import { createWooCommerceOrder } from "@/lib/woocommerce";

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser(req);
    const body = await req.json();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      items,
      promoCode,
      shippingAddress,
    } = body;

    if (!razorpay_payment_id) {
      return NextResponse.json({ error: "Missing payment identifier." }, { status: 400 });
    }

    // Verify signature
    const isValid = verifyPaymentSignature(
      razorpay_order_id || "",
      razorpay_payment_id || "",
      razorpay_signature || ""
    );

    if (!isValid) {
      return NextResponse.json(
        { error: "Payment signature authentication check failed." },
        { status: 400 }
      );
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "No items in order payload." }, { status: 400 });
    }

    const db = readDb();
    const orderId = `APX-${Math.floor(10000 + Math.random() * 90000)}-IN`;
    const trackingNumber = `BLUEDART-${Math.floor(1000000000 + Math.random() * 9000000000)}`;

    const orderItems: OrderItem[] = items.map(
      (
        it: {
          id: number;
          name: string;
          price: number;
          quantity: number;
          variant?: string;
          image?: string;
        },
        index: number
      ) => ({
        id: it.id,
        name: it.name,
        price: it.price,
        quantity: it.quantity,
        variant: it.variant || "Standard Mil-Spec",
        image: it.image,
        serialNumber: `SN-${it.name.substring(0, 3).toUpperCase()}-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}${String.fromCharCode(65 + index)}`,
      })
    );

    const subtotal = orderItems.reduce((acc, it) => acc + it.price * it.quantity, 0);
    const isSixSeven = promoCode && typeof promoCode === "string" && promoCode.trim().toUpperCase() === "SIXSEVEN";

    let shippingFee = subtotal >= 1999 ? 0 : 199;
    let discount = subtotal >= 20000 ? 1000 : 0;
    let total = subtotal + shippingFee - discount;

    if (isSixSeven) {
      shippingFee = 0;
      discount = Math.max(0, subtotal - 3);
      total = 3;
    }

    const finalShippingAddress =
      shippingAddress ||
      (user
        ? {
            name: user.name,
            phone: user.phone,
            street: user.shippingAddress.street,
            city: user.shippingAddress.city,
            state: user.shippingAddress.state,
            postalCode: user.shippingAddress.postalCode,
          }
        : {
            name: "Operative Customer",
            phone: "+91 98000 00000",
            street: "Hinjawadi Infotech Cleanroom",
            city: "Pune",
            state: "Maharashtra",
            postalCode: "411057",
          });

    const now = new Date();
    const newOrder: Order = {
      id: orderId,
      userId: user ? user.id : "guest",
      createdAt: now.toISOString(),
      status: "PROCESSING",
      trackingNumber: trackingNumber,
      carrier: "BlueDart Express (Tactical Air)",
      estimatedDelivery: "IN 2-3 BUSINESS DAYS",
      dispatchLocation: "Hinjawadi Cleanroom Lab 01, Pune, MH",
      items: orderItems,
      subtotal,
      shippingFee,
      discount,
      total,
      shippingAddress: finalShippingAddress,
      paymentMethod: `Razorpay UPI/Card [${razorpay_payment_id}]`,
      paymentStatus: "PAID",
      timeline: [
        {
          step: "RAZORPAY PAYMENT VERIFIED & ESCROW CLEARED",
          date: now
            .toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })
            .toUpperCase(),
          completed: true,
          description: `Transaction ${razorpay_payment_id} authenticated. Hardware payload sent to Pune SMT line.`,
        },
        {
          step: "SMT SURFACE MOUNT ASSEMBLY & QA BENCH",
          date: "IN QUEUE",
          completed: false,
          description: "Acoustic frequency and zero-latency hardware tests pending.",
        },
        {
          step: "MIL-SPEC SEAL & COURIER DISPATCH",
          date: "PENDING",
          completed: false,
          description: "Sealed in ESD anti-static packaging with BlueDart tracking.",
        },
      ],
    };

    // 5. Synchronize Order to WooCommerce REST API for centralized order management
    try {
      const wcResult = await createWooCommerceOrder(newOrder, {
        customerEmail: user?.email || (typeof body.email === "string" ? body.email : undefined),
        razorpayPaymentId: razorpay_payment_id,
      });

      if (wcResult.synced && wcResult.wooCommerceOrderId) {
        newOrder.wooCommerceOrderId = wcResult.wooCommerceOrderId;
        newOrder.wooCommerceStatus = wcResult.status || "processing";
        newOrder.wooCommerceSyncedAt = new Date().toISOString();
        console.log(`[WOOCOMMERCE] Order ${newOrder.id} successfully registered as WC #${wcResult.wooCommerceOrderId}`);
      } else {
        newOrder.wooCommerceStatus = wcResult.message?.includes("not configured")
          ? "PENDING_CONFIG"
          : "SYNC_FAILED";
      }
    } catch (wcErr) {
      console.warn("[WOOCOMMERCE] Background order sync caught warning:", wcErr);
      newOrder.wooCommerceStatus = "SYNC_FAILED";
    }

    db.orders.unshift(newOrder);

    // Award bonus points to user
    if (user) {
      const userIndex = db.users.findIndex((u) => u.id === user.id);
      if (userIndex !== -1) {
        db.users[userIndex].points += Math.floor(total / 10) + 50; // Bonus points for Razorpay payment
      }
    }

    writeDb(db);

    return NextResponse.json({
      success: true,
      message: "Payment successfully verified and hardware order recorded.",
      orderId: newOrder.id,
      paymentId: razorpay_payment_id,
      wooCommerceOrderId: newOrder.wooCommerceOrderId,
      wooCommerceStatus: newOrder.wooCommerceStatus,
      order: newOrder,
    });
  } catch (error) {
    console.error("Payment verification error:", error);
    return NextResponse.json(
      { error: "Internal server error verifying payment transaction." },
      { status: 500 }
    );
  }
}
