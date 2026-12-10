import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    const { emailOrPhone, password } = await req.json();

    if (!emailOrPhone || !password) {
      return NextResponse.json(
        { error: "Email or phone and password are required" },
        { status: 400 }
      );
    }

    const cleanIdentifier = emailOrPhone.trim().toLowerCase();

    // Find customer by email or phone (Strictly role = CUSTOMER to keep Admin completely isolated)
    const user = await prisma.user.findFirst({
      where: {
        OR: [
          { email: cleanIdentifier },
          { phone: emailOrPhone.trim() },
          { phone: `+91 ${emailOrPhone.trim().replace(/^\+91\s*/, '')}` },
        ],
        role: "CUSTOMER",
      },
      include: {
        addresses: {
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: "No customer account found with this email or WhatsApp number. Please sign up." },
        { status: 404 }
      );
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      return NextResponse.json(
        { error: "Incorrect password. Please try again." },
        { status: 401 }
      );
    }

    const customerData = {
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone || "",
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
      maxAge: 60 * 60 * 24 * 30, // 30 days
    });

    return res;
  } catch (err) {
    console.error("Login API error:", err);
    return NextResponse.json(
      { error: "Internal server error during login" },
      { status: 500 }
    );
  }
}
