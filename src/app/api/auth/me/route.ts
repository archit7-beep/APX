import { NextRequest, NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { readDb, writeDb } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const user = await getSessionUser(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized. Please sign in." }, { status: 401 });
    }

    const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone,
      shippingAddress: user.shippingAddress,
      memberSince: user.memberSince,
      loyaltyTier: user.loyaltyTier,
      points: user.points,
    };

    return NextResponse.json({ success: true, user: safeUser });
  } catch (error) {
    console.error("Auth check error:", error);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const currentUser = await getSessionUser(req);
    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized. Please sign in." }, { status: 401 });
    }

    const body = await req.json();
    const { name, phone, shippingAddress } = body;

    const db = readDb();
    const userIndex = db.users.findIndex((u) => u.id === currentUser.id);

    if (userIndex === -1) {
      return NextResponse.json({ error: "User record not found." }, { status: 404 });
    }

    if (name) db.users[userIndex].name = name.trim();
    if (phone) db.users[userIndex].phone = phone.trim();
    if (shippingAddress) {
      db.users[userIndex].shippingAddress = {
        ...db.users[userIndex].shippingAddress,
        ...shippingAddress,
      };
    }

    writeDb(db);

    const updatedUser = db.users[userIndex];
    const safeUser = {
      id: updatedUser.id,
      name: updatedUser.name,
      email: updatedUser.email,
      role: updatedUser.role,
      phone: updatedUser.phone,
      shippingAddress: updatedUser.shippingAddress,
      memberSince: updatedUser.memberSince,
      loyaltyTier: updatedUser.loyaltyTier,
      points: updatedUser.points,
    };

    return NextResponse.json({
      success: true,
      message: "Operative profile & telemetry coordinates updated.",
      user: safeUser,
    });
  } catch (error) {
    console.error("Profile update error:", error);
    return NextResponse.json({ error: "Internal server error." }, { status: 500 });
  }
}
