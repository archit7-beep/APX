import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { readDb, writeDb, Order, OrderItem } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const user = await getSessionUser(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized. Sign in to view orders." }, { status: 401 });
    }

    const db = readDb();
    // Filter orders for this user, sorted newest first
    const userOrders = db.orders
      .filter((o) => o.userId === user.id)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return NextResponse.json({ success: true, orders: userOrders });
  } catch (error) {
    console.error("Fetch orders error:", error);
    return NextResponse.json({ error: "Internal server error fetching orders." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getSessionUser(req);
    const body = await req.json();
    const { items, paymentMethod, shippingAddress, promoCode } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: "Order items payload is required." }, { status: 400 });
    }

    const db = readDb();
    const orderId = `APX-${Math.floor(10000 + Math.random() * 90000)}-IN`;
    const trackingNumber = `BLUEDART-${Math.floor(1000000000 + Math.random() * 9000000000)}`;

    const orderItems: OrderItem[] = items.map((it: { id: number; name: string; price: number; quantity: number; variant?: string; image?: string }, index: number) => ({
      id: it.id,
      name: it.name,
      price: it.price,
      quantity: it.quantity,
      variant: it.variant || "Standard Mil-Spec",
      image: it.image,
      serialNumber: `SN-${it.name.substring(0, 3).toUpperCase()}-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}${String.fromCharCode(65 + index)}`,
    }));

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

    const finalShippingAddress = shippingAddress || (user ? {
      name: user.name,
      phone: user.phone,
      street: user.shippingAddress.street,
      city: user.shippingAddress.city,
      state: user.shippingAddress.state,
      postalCode: user.shippingAddress.postalCode,
    } : {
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
      paymentMethod: paymentMethod || "UPI / Razorpay (Instant)",
      paymentStatus: "PAID",
      timeline: [
        {
          step: "ORDER PLACED & ENCRYPTED TELEMETRY",
          date: now.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }).toUpperCase(),
          completed: true,
          description: "Hardware acquisition verified. Payload dispatched to Hinjawadi Cleanroom SMT bench.",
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

    db.orders.unshift(newOrder);

    // If user is logged in, award 100 bonus telemetry points per ₹1,000 spent
    if (user) {
      const userIndex = db.users.findIndex((u) => u.id === user.id);
      if (userIndex !== -1) {
        const bonusPoints = Math.floor(total / 100);
        db.users[userIndex].points += bonusPoints;
      }
    }

    writeDb(db);

    return NextResponse.json({
      success: true,
      message: "Order placed and logged in Apocalypse telemetry matrix.",
      order: newOrder,
    }, { status: 201 });
  } catch (error) {
    console.error("Create order error:", error);
    return NextResponse.json({ error: "Internal server error creating order." }, { status: 500 });
  }
}
