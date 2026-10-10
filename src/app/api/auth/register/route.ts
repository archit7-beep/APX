import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb, User } from "@/lib/db";
import { hashPassword, signAuthToken, COOKIE_NAME } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, password, phone } = body;

    if (!name || !email || !password) {
      return NextResponse.json(
        { error: "Name, email, and password are required." },
        { status: 400 }
      );
    }

    const trimmedEmail = email.toLowerCase().trim();
    const db = readDb();

    if (db.users.some((u) => u.email.toLowerCase() === trimmedEmail)) {
      return NextResponse.json(
        { error: "An operative account with this email already exists." },
        { status: 409 }
      );
    }

    const newUser: User = {
      id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      name: name.trim(),
      email: trimmedEmail,
      passwordHash: hashPassword(password),
      role: "user",
      phone: phone?.trim() || "+91 90000 00000",
      shippingAddress: {
        street: "Hinjawadi IT Park / Koregaon Park",
        city: "Pune",
        state: "Maharashtra",
        postalCode: "411057",
        country: "India",
      },
      memberSince: new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" }).toUpperCase(),
      loyaltyTier: "RECRUIT",
      points: 250, // 250 bonus telemetry points on registration
    };

    db.users.push(newUser);
    writeDb(db);

    const token = signAuthToken({
      userId: newUser.id,
      email: newUser.email,
      name: newUser.name,
      role: newUser.role,
    });

    const safeUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      phone: newUser.phone,
      shippingAddress: newUser.shippingAddress,
      memberSince: newUser.memberSince,
      loyaltyTier: newUser.loyaltyTier,
      points: newUser.points,
    };

    const response = NextResponse.json(
      { success: true, message: "Account registered successfully", user: safeUser, token },
      { status: 201 }
    );

    response.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 30 * 24 * 60 * 60, // 30 days
      sameSite: "lax",
    });

    return response;
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Internal server error during registration." },
      { status: 500 }
    );
  }
}
