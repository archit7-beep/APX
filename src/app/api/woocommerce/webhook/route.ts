import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import { verifyWooCommerceWebhook } from "@/lib/woocommerce";

/**
 * POST /api/woocommerce/webhook
 * Receives real-time order lifecycle updates from WooCommerce (order.updated, order.completed)
 */
export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-wc-webhook-signature") || "";
    const topic = req.headers.get("x-wc-webhook-topic") || "order.updated";

    // 1. Verify webhook authenticity
    const isValid = verifyWooCommerceWebhook(rawBody, signature);
    if (!isValid) {
      console.warn("[WOOCOMMERCE WEBHOOK] Signature verification failed.");
      return NextResponse.json({ error: "Invalid webhook HMAC signature." }, { status: 401 });
    }

    if (!rawBody) {
      return NextResponse.json({ received: true });
    }

    const payload = JSON.parse(rawBody);
    const wcOrderId = payload.id;
    const wcStatus = (payload.status || "").toLowerCase();

    // Look for our APX order ID in WooCommerce meta_data
    const apxIdMeta = payload.meta_data?.find(
      (m: { key: string; value: any }) => m.key === "apx_order_id"
    );
    const apxOrderId = apxIdMeta ? String(apxIdMeta.value) : null;

    const db = readDb();
    // Match by APX Order ID or WooCommerce Order ID
    const orderIndex = db.orders.findIndex(
      (o) => (apxOrderId && o.id === apxOrderId) || (wcOrderId && o.wooCommerceOrderId === wcOrderId)
    );

    if (orderIndex === -1) {
      return NextResponse.json({
        received: true,
        message: `Order not found in APX matrix for WC #${wcOrderId}`,
      });
    }

    const order = db.orders[orderIndex];
    order.wooCommerceStatus = wcStatus;
    order.wooCommerceOrderId = wcOrderId;

    const nowFormatted = new Date()
      .toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
      .toUpperCase();

    // Map WooCommerce statuses to Apocalypse Mil-Spec status & timeline
    if (wcStatus === "completed") {
      order.status = "DELIVERED";
      // Ensure all timeline steps are marked complete
      order.timeline.forEach((t) => (t.completed = true));
      order.timeline.push({
        step: "DELIVERED TO OPERATIVE DISPATCH ADDRESS",
        date: nowFormatted,
        completed: true,
        description: "Verified handover by BlueDart courier agent.",
      });
    } else if (wcStatus === "processing") {
      order.status = "ASSEMBLY & SMT QA";
      if (order.timeline[1]) {
        order.timeline[1].completed = true;
        order.timeline[1].date = nowFormatted;
      }
    } else if (wcStatus === "cancelled" || wcStatus === "refunded") {
      order.paymentStatus = "PENDING";
      order.timeline.push({
        step: `ORDER STATUS: ${wcStatus.toUpperCase()}`,
        date: nowFormatted,
        completed: true,
        description: `Order was marked as ${wcStatus} in central WooCommerce dashboard.`,
      });
    }

    // Check for BlueDart tracking updates in WooCommerce meta
    const trackingMeta = payload.meta_data?.find(
      (m: { key: string; value: any }) =>
        m.key === "bluedart_tracking_number" ||
        m.key === "_tracking_number" ||
        m.key === "tracking_number"
    );
    if (trackingMeta && trackingMeta.value) {
      order.trackingNumber = String(trackingMeta.value);
    }

    writeDb(db);
    console.log(`[WOOCOMMERCE WEBHOOK] Updated APX order ${order.id} status to ${order.status} (${wcStatus})`);

    return NextResponse.json({
      success: true,
      orderId: order.id,
      wooCommerceOrderId: wcOrderId,
      updatedStatus: order.status,
    });
  } catch (err: any) {
    console.error("WooCommerce webhook error:", err);
    return NextResponse.json({ error: "Webhook processing error", details: err?.message }, { status: 500 });
  }
}
