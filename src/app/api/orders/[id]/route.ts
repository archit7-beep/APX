import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { readDb } from "@/lib/db";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const user = await getSessionUser(req);
    const db = readDb();
    const order = db.orders.find((o) => o.id === id);

    if (!order) {
      return NextResponse.json({ error: "Order telemetry record not found." }, { status: 404 });
    }

    // Allow user to access their own order, or admin, or guest lookup
    if (user && order.userId !== "guest" && order.userId !== user.id && user.role !== "admin") {
      return NextResponse.json({ error: "Access denied to this order record." }, { status: 403 });
    }

    return NextResponse.json({ success: true, order });
  } catch (error) {
    console.error("Order lookup error:", error);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
