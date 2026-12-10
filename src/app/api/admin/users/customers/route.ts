import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const customers = await prisma.user.findMany({
      where: {
        role: "CUSTOMER",
      },
      include: {
        addresses: {
          orderBy: { createdAt: "desc" },
        },
        orders: {
          select: {
            id: true,
            orderNumber: true,
            totalPaise: true,
            createdAt: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 100,
    });

    const formatted = customers.map((c) => {
      const defaultAddr = c.addresses.find((a) => a.isDefault) || c.addresses[0];
      const addressString = defaultAddr
        ? `${defaultAddr.addressLine1}, ${defaultAddr.addressLine2 || ''} ${defaultAddr.city}, ${defaultAddr.state} - ${defaultAddr.pincode}`.replace(/\s+/g, ' ').trim()
        : "Address pending";

      return {
        id: c.id,
        name: c.name,
        email: c.email,
        phone: c.phone || "Not provided",
        registeredAt: new Intl.DateTimeFormat("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }).format(new Date(c.createdAt)),
        address: addressString,
        city: defaultAddr ? defaultAddr.city : "Delhi",
        state: defaultAddr ? defaultAddr.state : "Delhi",
        pincode: defaultAddr ? defaultAddr.pincode : "N/A",
        ordersCount: c.orders.length,
        totalSpentPaise: c.orders.reduce((sum, o) => sum + o.totalPaise, 0),
      };
    });

    return NextResponse.json({ success: true, customers: formatted });
  } catch (err) {
    console.error("Error fetching customers for admin:", err);
    return NextResponse.json({ success: false, customers: [] });
  }
}
