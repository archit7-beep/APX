import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb, Order } from "@/lib/db";
import {
  isWooCommerceConfigured,
  getWooCommerceConfig,
  createWooCommerceOrder,
  pingWooCommerce,
} from "@/lib/woocommerce";

/**
 * GET /api/woocommerce/sync
 * Returns connectivity status and diagnostics for WooCommerce REST API
 */
export async function GET() {
  try {
    const config = getWooCommerceConfig();
    const ping = await pingWooCommerce();
    const db = readDb();

    const syncedCount = db.orders.filter((o) => o.wooCommerceOrderId).length;
    const pendingCount = db.orders.filter((o) => !o.wooCommerceOrderId).length;

    return NextResponse.json({
      success: true,
      configured: config.isConfigured,
      storeUrl: config.url || null,
      hasConsumerKey: Boolean(config.consumerKey),
      hasConsumerSecret: Boolean(config.consumerSecret),
      connection: ping,
      stats: {
        totalOrders: db.orders.length,
        syncedToWooCommerce: syncedCount,
        pendingSync: pendingCount,
      },
    });
  } catch (error: any) {
    console.error("WooCommerce diagnostics error:", error);
    return NextResponse.json(
      { error: "Failed to run WooCommerce diagnostics", details: error?.message },
      { status: 500 }
    );
  }
}

/**
 * POST /api/woocommerce/sync
 * Manually trigger order synchronization to WooCommerce
 * Body: { orderId?: string, syncAll?: boolean }
 */
export async function POST(req: NextRequest) {
  try {
    if (!isWooCommerceConfigured()) {
      return NextResponse.json(
        {
          error:
            "WooCommerce is not configured. Please add WOOCOMMERCE_URL, WOOCOMMERCE_CONSUMER_KEY, and WOOCOMMERCE_CONSUMER_SECRET to your environment variables.",
        },
        { status: 400 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const { orderId, syncAll } = body;
    const db = readDb();

    if (orderId) {
      const order = db.orders.find((o) => o.id === orderId);
      if (!order) {
        return NextResponse.json(
          { error: `Order ${orderId} not found in database.` },
          { status: 404 }
        );
      }

      const syncResult = await createWooCommerceOrder(order, {
        customerEmail: order.customerEmail || "operative@apocalypse.in",
      });

      if (syncResult.synced && syncResult.wooCommerceOrderId) {
        order.wooCommerceOrderId = syncResult.wooCommerceOrderId;
        order.wooCommerceStatus = syncResult.status || "processing";
        order.wooCommerceSyncedAt = new Date().toISOString();
        writeDb(db);

        return NextResponse.json({
          success: true,
          message: `Order ${orderId} successfully synced to WooCommerce #${syncResult.wooCommerceOrderId}`,
          wooCommerceOrderId: syncResult.wooCommerceOrderId,
          status: syncResult.status,
        });
      } else {
        return NextResponse.json(
          {
            error: `Failed to sync order ${orderId} to WooCommerce`,
            details: syncResult.error || syncResult.message,
          },
          { status: 502 }
        );
      }
    }

    if (syncAll) {
      const unsyncedOrders = db.orders.filter((o) => !o.wooCommerceOrderId);
      const results: Array<{ orderId: string; success: boolean; wcOrderId?: number }> = [];

      for (const order of unsyncedOrders) {
        const res = await createWooCommerceOrder(order, {
          customerEmail: order.customerEmail || "operative@apocalypse.in",
        });

        if (res.synced && res.wooCommerceOrderId) {
          order.wooCommerceOrderId = res.wooCommerceOrderId;
          order.wooCommerceStatus = res.status || "processing";
          order.wooCommerceSyncedAt = new Date().toISOString();
          results.push({ orderId: order.id, success: true, wcOrderId: res.wooCommerceOrderId });
        } else {
          results.push({ orderId: order.id, success: false });
        }
      }

      writeDb(db);

      return NextResponse.json({
        success: true,
        message: `Processed ${unsyncedOrders.length} orders for synchronization.`,
        syncedCount: results.filter((r) => r.success).length,
        results,
      });
    }

    return NextResponse.json(
      { error: "Provide either 'orderId' or 'syncAll: true' in request payload." },
      { status: 400 }
    );
  } catch (error: any) {
    console.error("WooCommerce sync route error:", error);
    return NextResponse.json(
      { error: "Internal server error during WooCommerce order synchronization." },
      { status: 500 }
    );
  }
}
