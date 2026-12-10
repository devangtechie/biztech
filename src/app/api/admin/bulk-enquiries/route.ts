import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const messages = await prisma.contactMessage.findMany({
      where: {
        OR: [
          { subject: { contains: "Bulk" } },
          { subject: { contains: "Order" } },
          { message: { contains: "Quantity" } },
        ],
      },
      orderBy: { createdAt: "desc" },
      take: 100,
    });

    const formatted = messages.map((m) => {
      // Parse details from message text if available
      const lines = m.message.split("\n");
      const companyLine = lines.find((l) => l.includes("Company / Institution:"));
      const companyName = companyLine ? companyLine.replace("Company / Institution:", "").trim() : m.name;
      const qtyLine = lines.find((l) => l.includes("Quantity Needed:"));
      const qty = qtyLine ? parseInt(qtyLine.replace("Quantity Needed:", "").trim()) || 10 : 10;

      return {
        id: m.id,
        companyName,
        contactPerson: m.name,
        email: m.email,
        phone: m.phone,
        pincode: "110019",
        quantity: qty,
        budgetPerUnit: 25000,
        requirements: m.message,
        stage: (m.status === "REPLIED" ? "CONTACTED" : "NEW") as any,
        createdAt: new Intl.DateTimeFormat("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }).format(new Date(m.createdAt)),
      };
    });

    return NextResponse.json({ success: true, enquiries: formatted });
  } catch (error: any) {
    console.error("[Admin Bulk Enquiries GET Error]", error);
    return NextResponse.json({ success: false, enquiries: [] });
  }
}
