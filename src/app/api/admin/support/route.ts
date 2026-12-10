import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const [tickets, contactMessages] = await Promise.all([
      prisma.supportTicket.findMany({
        orderBy: { createdAt: "desc" },
        take: 50,
      }),
      prisma.contactMessage.findMany({
        orderBy: { createdAt: "desc" },
        take: 50,
      }),
    ]);

    const formattedTickets = tickets.map((t) => {
      const createdAtFormatted = new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date(t.createdAt));

      return {
        id: t.id,
        ticketNumber: t.ticketNumber,
        subject: t.subject || `Support Request - ${t.category}`,
        customerName: t.customerName,
        customerEmail: t.customerEmail,
        orderNumber: t.orderNumber || undefined,
        status: (t.status as any) || "OPEN",
        priority: t.category === "TRANSIT_DAMAGE" ? "HIGH" : t.category === "WARRANTY" ? "MEDIUM" : "LOW",
        assignedStaff: "Vikas Sharma",
        createdAt: createdAtFormatted,
        messages: [
          {
            sender: "CUSTOMER" as const,
            text: t.message,
            timestamp: createdAtFormatted,
          },
        ],
      };
    });

    const formattedMessages = contactMessages.map((m) => {
      const createdAtFormatted = new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date(m.createdAt));

      return {
        id: m.id,
        name: m.name,
        email: m.email,
        phone: m.phone,
        subject: m.subject,
        message: m.message,
        createdAt: createdAtFormatted,
        status: (m.status as any) || "UNREAD",
      };
    });

    return NextResponse.json({
      success: true,
      tickets: formattedTickets,
      contactMessages: formattedMessages,
    });
  } catch (error) {
    console.error("[Admin Support GET Error]", error);
    return NextResponse.json({ success: false, tickets: [], contactMessages: [] });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { ticketId, status, replyText } = await req.json();

    if (!ticketId) {
      return NextResponse.json({ error: "Ticket ID is required" }, { status: 400 });
    }

    const updated = await prisma.supportTicket.update({
      where: { id: ticketId },
      data: {
        ...(status ? { status } : {}),
      },
    });

    return NextResponse.json({ success: true, ticket: updated });
  } catch (error) {
    console.error("[Admin Support POST Error]", error);
    return NextResponse.json({ error: "Failed to update ticket" }, { status: 500 });
  }
}
