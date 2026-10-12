import crypto from "crypto";
import { Order } from "./db";

export interface WooCommerceConfig {
  url: string;
  consumerKey: string;
  consumerSecret: string;
  webhookSecret?: string;
  isConfigured: boolean;
}

export function getWooCommerceConfig(): WooCommerceConfig {
  const rawUrl =
    process.env.WOOCOMMERCE_URL ||
    process.env.WC_URL ||
    process.env.WORDPRESS_URL ||
    "";
  
  // Clean URL: remove trailing slash
  const url = rawUrl.trim().replace(/\/+$/, "");
  const consumerKey = (
    process.env.WOOCOMMERCE_CONSUMER_KEY ||
    process.env.WC_CONSUMER_KEY ||
    ""
  ).trim();
  const consumerSecret = (
    process.env.WOOCOMMERCE_CONSUMER_SECRET ||
    process.env.WC_CONSUMER_SECRET ||
    ""
  ).trim();
  const webhookSecret = (
    process.env.WOOCOMMERCE_WEBHOOK_SECRET ||
    process.env.WC_WEBHOOK_SECRET ||
    ""
  ).trim();

  const isConfigured = Boolean(
    url &&
    consumerKey &&
    consumerSecret &&
    !consumerKey.includes("YOUR_") &&
    !consumerSecret.includes("YOUR_")
  );

  return {
    url,
    consumerKey,
    consumerSecret,
    webhookSecret,
    isConfigured,
  };
}

export function isWooCommerceConfigured(): boolean {
  return getWooCommerceConfig().isConfigured;
}

/**
 * Generates Basic Auth Header for WooCommerce REST API v3
 */
function getAuthHeader(config: WooCommerceConfig): string {
  const credentials = Buffer.from(
    `${config.consumerKey}:${config.consumerSecret}`
  ).toString("base64");
  return `Basic ${credentials}`;
}

/**
 * Builds candidate URLs for a given WooCommerce path to survive:
 * 1. Standard Pretty Permalinks (/wp-json/wc/v3/...)
 * 2. Header-stripping hosts (Query Param Auth)
 * 3. Default WordPress Plain Permalinks (/?rest_route=/wc/v3/...)
 */
function getCandidateUrls(subPath: string, config: WooCommerceConfig): Array<{ url: string; useAuthHeader: boolean }> {
  const cleanPath = subPath.replace(/^\/+/, "");
  const sep = cleanPath.includes("?") ? "&" : "?";
  const authQuery = `${sep}consumer_key=${encodeURIComponent(config.consumerKey)}&consumer_secret=${encodeURIComponent(config.consumerSecret)}`;

  return [
    // 1. Standard REST URL with Basic Auth Header
    { url: `${config.url}/wp-json/wc/v3/${cleanPath}`, useAuthHeader: true },
    // 2. Standard REST URL with Query Param Auth (for hosts that strip Authorization header)
    { url: `${config.url}/wp-json/wc/v3/${cleanPath}${authQuery}`, useAuthHeader: false },
    // 3. Fallback for WordPress sites with Plain Permalinks enabled (?rest_route=)
    {
      url: `${config.url}/?rest_route=/wc/v3/${cleanPath.split("?")[0]}&consumer_key=${encodeURIComponent(config.consumerKey)}&consumer_secret=${encodeURIComponent(config.consumerSecret)}`,
      useAuthHeader: false,
    },
  ];
}

/**
 * Robust fetch that iterates candidate URLs if REST API route is disabled / not found
 */
async function fetchWooCommerceApi(
  subPath: string,
  options: RequestInit,
  config: WooCommerceConfig
): Promise<Response> {
  const candidates = getCandidateUrls(subPath, config);
  let lastResponse: Response | null = null;

  for (const candidate of candidates) {
    try {
      const headers = new Headers(options.headers || {});
      if (candidate.useAuthHeader) {
        headers.set("Authorization", getAuthHeader(config));
      } else {
        headers.delete("Authorization");
      }

      const res = await fetch(candidate.url, {
        ...options,
        headers,
      });

      // If successful, or if it returned a real business error from WooCommerce (like invalid product or validation), return it
      if (res.ok || (res.status !== 404 && res.status !== 403 && res.status !== 500)) {
        return res;
      }

      lastResponse = res;
    } catch (err) {
      // Continue to next candidate URL
    }
  }

  return lastResponse || new Response(JSON.stringify({ error: "WooCommerce unreachable" }), { status: 502 });
}

export interface SyncResult {
  success: boolean;
  synced: boolean;
  wooCommerceOrderId?: number;
  status?: string;
  message: string;
  error?: string;
  rawResponse?: any;
}

/**
 * Creates and registers a verified order in WooCommerce REST API
 */
export async function createWooCommerceOrder(
  order: Order,
  options?: {
    customerEmail?: string;
    razorpayPaymentId?: string;
  }
): Promise<SyncResult> {
  const config = getWooCommerceConfig();

  if (!config.isConfigured) {
    return {
      success: true,
      synced: false,
      message:
        "WooCommerce credentials not configured in environment. Order logged in local database.",
    };
  }

  try {
    // Split name into first and last
    const nameParts = (order.shippingAddress.name || "Operative Customer").trim().split(" ");
    const firstName = nameParts[0] || "Operative";
    const lastName = nameParts.slice(1).join(" ") || "Customer";

    const customerEmail =
      options?.customerEmail ||
      order.customerEmail ||
      "operative@apocalypse.in";

    const lineItems = order.items.map((it) => ({
      name: it.name,
      sku: `APX-${it.name.replace(/[^a-zA-Z0-9]/g, "").toUpperCase()}`,
      quantity: it.quantity,
      price: (it.price).toString(),
      total: (it.price * it.quantity).toString(),
      meta_data: [
        { key: "Variant", value: it.variant },
        { key: "Assigned Serial", value: it.serialNumber },
      ],
    }));

    const metaData = [
      { key: "apx_order_id", value: order.id },
      { key: "bluedart_tracking_number", value: order.trackingNumber },
      { key: "dispatch_facility", value: order.dispatchLocation },
      { key: "carrier", value: order.carrier },
      { key: "estimated_delivery", value: order.estimatedDelivery },
    ];

    if (options?.razorpayPaymentId) {
      metaData.push({
        key: "razorpay_payment_id",
        value: options.razorpayPaymentId,
      });
    }

    const payload = {
      payment_method: "razorpay",
      payment_method_title: "Razorpay (APX Encrypted Gateway)",
      set_paid: true,
      transaction_id: options?.razorpayPaymentId || `pay_${Date.now()}`,
      status: "processing",
      billing: {
        first_name: firstName,
        last_name: lastName,
        address_1: order.shippingAddress.street || "Cleanroom Facility",
        city: order.shippingAddress.city || "Pune",
        state: order.shippingAddress.state || "Maharashtra",
        postcode: order.shippingAddress.postalCode || "411057",
        country: "IN",
        email: customerEmail,
        phone: order.shippingAddress.phone || "+91 98234 11099",
      },
      shipping: {
        first_name: firstName,
        last_name: lastName,
        address_1: order.shippingAddress.street || "Cleanroom Facility",
        city: order.shippingAddress.city || "Pune",
        state: order.shippingAddress.state || "Maharashtra",
        postcode: order.shippingAddress.postalCode || "411057",
        country: "IN",
      },
      line_items: lineItems,
      shipping_lines: [
        {
          method_id: "bluedart_tactical_air",
          method_title: "BlueDart Express (Tactical Air)",
          total: (order.shippingFee || 0).toString(),
        },
      ],
      fee_lines:
        order.discount && order.discount > 0
          ? [
              {
                name: "Tactical Arsenal Discount / Promo",
                total: (-order.discount).toString(),
              },
            ]
          : [],
      meta_data: metaData,
    };

    const res = await fetchWooCommerceApi(
      "orders",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
      config
    );

    if (!res.ok) {
      const errorText = await res.text();
      console.error("WooCommerce order creation failed:", res.status, errorText);
      return {
        success: false,
        synced: false,
        message: `WooCommerce API responded with status ${res.status}. Check WordPress Permalinks (set to Post Name) and REST API keys.`,
        error: errorText,
      };
    }

    const data = await res.json();
    return {
      success: true,
      synced: true,
      wooCommerceOrderId: data.id,
      status: data.status,
      message: `Successfully synchronized to WooCommerce order #${data.id}`,
      rawResponse: data,
    };
  } catch (err: any) {
    console.error("WooCommerce synchronization exception:", err);
    return {
      success: false,
      synced: false,
      message: "Network or configuration failure communicating with WooCommerce API.",
      error: err?.message || String(err),
    };
  }
}

/**
 * Fetch a WooCommerce order by its WC Order ID
 */
export async function getWooCommerceOrder(wcOrderId: number): Promise<any | null> {
  const config = getWooCommerceConfig();
  if (!config.isConfigured) return null;

  try {
    const res = await fetchWooCommerceApi(
      `orders/${wcOrderId}`,
      { method: "GET", cache: "no-store" },
      config
    );

    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    console.error("Failed to fetch WooCommerce order:", err);
    return null;
  }
}

/**
 * Update WooCommerce Order Status (e.g. processing, completed, cancelled)
 */
export async function updateWooCommerceOrderStatus(
  wcOrderId: number,
  status: "pending" | "processing" | "on-hold" | "completed" | "cancelled" | "refunded" | "failed",
  note?: string
): Promise<boolean> {
  const config = getWooCommerceConfig();
  if (!config.isConfigured) return false;

  try {
    const res = await fetchWooCommerceApi(
      `orders/${wcOrderId}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          ...(note ? { customer_note: note } : {}),
        }),
      },
      config
    );

    return res.ok;
  } catch (err) {
    console.error("Failed to update WooCommerce order status:", err);
    return false;
  }
}

/**
 * Verify WooCommerce incoming webhook signature
 */
export function verifyWooCommerceWebhook(rawBody: string, signature: string): boolean {
  const config = getWooCommerceConfig();
  if (!config.webhookSecret) return true; // Pass if secret not enforced

  try {
    const computedSignature = crypto
      .createHmac("sha256", config.webhookSecret)
      .update(rawBody)
      .digest("base64");

    return crypto.timingSafeEqual(
      Buffer.from(computedSignature),
      Buffer.from(signature)
    );
  } catch {
    return false;
  }
}

/**
 * Test connectivity to WooCommerce store
 */
export async function pingWooCommerce(): Promise<{
  ok: boolean;
  message: string;
  storeUrl?: string;
  version?: string;
  hint?: string;
}> {
  const config = getWooCommerceConfig();
  if (!config.isConfigured) {
    return {
      ok: false,
      message: "WooCommerce environment variables missing or incomplete.",
    };
  }

  try {
    const res = await fetchWooCommerceApi(
      "system_status",
      { method: "GET", cache: "no-store" },
      config
    );

    if (res.ok) {
      const data = await res.json().catch(() => ({}));
      return {
        ok: true,
        message: "WooCommerce REST API connected successfully.",
        storeUrl: config.url,
        version: data?.environment?.version || "3.x",
      };
    }

    // Fallback: test orders list endpoint with limit=1
    const ordersRes = await fetchWooCommerceApi(
      "orders?per_page=1",
      { method: "GET", cache: "no-store" },
      config
    );

    if (ordersRes.ok) {
      return {
        ok: true,
        message: "WooCommerce REST API authenticated successfully via orders endpoint.",
        storeUrl: config.url,
      };
    }

    return {
      ok: false,
      message: `WooCommerce responded with HTTP status ${ordersRes.status}`,
      storeUrl: config.url,
      hint:
        ordersRes.status === 404
          ? "Ensure WordPress Permalinks are set to 'Post name' in WP Admin -> Settings -> Permalinks, and verify WOOCOMMERCE_URL points to the WordPress root domain."
          : ordersRes.status === 401 || ordersRes.status === 403
          ? "Check that your Consumer Key and Consumer Secret have 'Read/Write' permissions in WooCommerce -> Settings -> Advanced -> REST API."
          : undefined,
    };
  } catch (err: any) {
    return {
      ok: false,
      message: `Failed to connect to WooCommerce: ${err?.message || String(err)}`,
      storeUrl: config.url,
      hint: "Check that your WordPress site is online and reachable from Vercel.",
    };
  }
}
