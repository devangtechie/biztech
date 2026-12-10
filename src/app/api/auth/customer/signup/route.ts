import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, password, address } = body;

    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: "Name, email, and WhatsApp number are required" },
        { status: 400 }
      );
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();

    // Check if user already exists
    const existing = await prisma.user.findFirst({
      where: {
        OR: [
          { email: cleanEmail },
          { phone: cleanPhone },
        ],
      },
    });

    if (existing) {
      return NextResponse.json(
        { error: "An account with this email or WhatsApp number already exists. Please log in." },
        { status: 409 }
      );
    }

    // Hash password or default random
    const rawPass = password && password.length >= 6 ? password : "CustomerPass@2026";
    const passwordHash = await bcrypt.hash(rawPass, 10);

    // Create Customer User (Strictly role = CUSTOMER)
    const newUser = await prisma.user.create({
      data: {
        name: name.trim(),
        email: cleanEmail,
        phone: cleanPhone,
        passwordHash,
        role: "CUSTOMER",
      },
    });

    // Create Delivery Address if provided
    let createdAddress = null;
    if (address && address.addressLine1 && address.pincode) {
      createdAddress = await prisma.userAddress.create({
        data: {
          userId: newUser.id,
          label: address.label || "Home",
          fullName: address.fullName || name.trim(),
          phone: address.phone || cleanPhone,
          addressLine1: address.addressLine1.trim(),
          addressLine2: address.addressLine2 ? address.addressLine2.trim() : null,
          landmark: address.landmark ? address.landmark.trim() : null,
          city: address.city ? address.city.trim() : "New Delhi",
          state: address.state ? address.state.trim() : "Delhi",
          pincode: address.pincode.trim(),
          isDefault: true,
        },
      });
    }

    const customerData = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      phone: newUser.phone || cleanPhone,
      role: "CUSTOMER" as const,
      addresses: createdAddress
        ? [
            {
              id: createdAddress.id,
              label: createdAddress.label as any,
              fullName: createdAddress.fullName,
              phone: createdAddress.phone,
              addressLine1: createdAddress.addressLine1,
              addressLine2: createdAddress.addressLine2 || "",
              landmark: createdAddress.landmark || "",
              city: createdAddress.city,
              state: createdAddress.state,
              pincode: createdAddress.pincode,
              isDefault: true,
            },
          ]
        : [],
      createdAt: newUser.createdAt.toISOString(),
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
    console.error("Signup API error:", err);
    return NextResponse.json(
      { error: "Failed to create customer account" },
      { status: 500 }
    );
  }
}
