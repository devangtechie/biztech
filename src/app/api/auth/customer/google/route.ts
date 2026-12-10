import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      email = "google.shopper@gmail.com",
      name = "Google Verified Shopper",
      phone = "+91 9811002233",
    } = body;

    const cleanEmail = email.trim().toLowerCase();

    // Check if customer exists
    let user = await prisma.user.findFirst({
      where: {
        email: cleanEmail,
        role: "CUSTOMER",
      },
      include: {
        addresses: { orderBy: { createdAt: "desc" } },
      },
    });

    if (!user) {
      const passwordHash = await bcrypt.hash(`GoogleAuth_${Date.now()}`, 10);
      user = await prisma.user.create({
        data: {
          name,
          email: cleanEmail,
          phone,
          passwordHash,
          role: "CUSTOMER",
        },
        include: { addresses: true },
      });
    }

    const customerData = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone || phone,
      role: "CUSTOMER" as const,
      addresses: user.addresses.map((a) => ({
        id: a.id,
        label: a.label as any,
        fullName: a.fullName,
        phone: a.phone,
        addressLine1: a.addressLine1,
        addressLine2: a.addressLine2 || "",
        landmark: a.landmark || "",
        city: a.city,
        state: a.state,
        pincode: a.pincode,
        isDefault: a.isDefault,
      })),
      createdAt: user.createdAt.toISOString(),
    };

    const res = NextResponse.json({
      success: true,
      user: customerData,
    });

    res.cookies.set("biztech_customer_session", "active", {
      httpOnly: false,
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });

    return res;
  } catch (err) {
    console.error("Google Auth API error:", err);
    return NextResponse.json(
      { error: "Google authentication failed" },
      { status: 500 }
    );
  }
}
