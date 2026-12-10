import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");
    const phone = searchParams.get("phone");
    const userId = searchParams.get("userId");

    if (!email && !phone && !userId) {
      return NextResponse.json({ orders: [] });
    }

    const orConditions: any[] = [];
    if (userId) orConditions.push({ userId });
    if (email) {
      orConditions.push({ guestEmail: email.toLowerCase() });
      orConditions.push({ user: { email: email.toLowerCase() } });
    }
    if (phone) {
      const cleanPhone = phone.replace(/[^0-9]/g, "");
      orConditions.push({ shippingPhone: { contains: cleanPhone.slice(-10) } });
      orConditions.push({ guestPhone: { contains: cleanPhone.slice(-10) } });
    }

    const orders = await prisma.order.findMany({
      where: {
        OR: orConditions,
      },
      include: {
        items: true,
        payments: true,
        refunds: true,
      },
      orderBy: { createdAt: "desc" },
    });

    const formatted = orders.map((o) => {
      const dateFormatted = new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date(o.createdAt));

      const itemsSummary = o.items.map((i) => `${i.laptopTitle} (x${i.quantity})`).join(", ") || "Refurbished Laptop";
      const totalFormatted = `₹${(o.totalPaise / 100).toLocaleString("en-IN")}`;

      return {
        orderNumber: o.orderNumber,
        date: dateFormatted,
        status: o.status,
        courier: o.trackingNumber ? `${o.courierName || "Courier"} (AWB: ${o.trackingNumber})` : "Standard Insured Express Dispatch",
        total: totalFormatted,
        items: itemsSummary,
        warranty: `${o.items[0]?.warrantyMonths || 6} Months Hardware Warranty Active`,
      };
    });

    return NextResponse.json({ orders: formatted });
  } catch (error) {
    console.error("[Account Orders Error]", error);
    return NextResponse.json({ orders: [] });
  }
}
