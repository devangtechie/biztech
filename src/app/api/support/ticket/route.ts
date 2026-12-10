import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const rateLimit = checkRateLimit(`ticket_${ip}`, 5, 60000);
    if (!rateLimit.success) {
      return NextResponse.json({ error: "Too many tickets created. Please wait." }, { status: 429 });
    }

    const body = await req.json();
    const {
      customerName,
      customerEmail,
      customerPhone,
      orderNumber,
      category,
      subject,
      message,
      unboxingVideoUrl,
    } = body;

    if (!customerName || !customerEmail || !customerPhone || !subject || !message) {
      return NextResponse.json({ error: "Please fill all required fields." }, { status: 400 });
    }

    const ticketNumber = `TKT-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;

    const ticket = await prisma.supportTicket.create({
      data: {
        ticketNumber,
        customerName,
        customerEmail,
        customerPhone,
        orderNumber: orderNumber || null,
        category: category || "GENERAL",
        subject,
        message,
        unboxingVideoUrl: unboxingVideoUrl || null,
        status: "OPEN",
      },
    });

    return NextResponse.json({ success: true, ticket });
  } catch (err) {
    console.error("[Ticket Creation Error]", err);
    return NextResponse.json({ error: "Failed to create support ticket." }, { status: 500 });
  }
}
