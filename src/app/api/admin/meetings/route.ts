import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const dbMeetings = await prisma.videoMeeting.findMany({
      include: {
        laptop: true,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 50,
    });

    const formatted = dbMeetings.map((m) => {
      const dateFormatted = new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date(m.scheduledAt));

      return {
        id: m.id,
        meetingCode: `BTZ-${m.meetingToken.slice(0, 8).toUpperCase()}`,
        customerName: m.customerName,
        customerPhoneMasked: m.customerPhone.replace(/(\d{2})\d{4}(\d{4})/, "$1xxxx$2"),
        customerPhone: m.customerPhone,
        customerEmail: m.customerEmail,
        laptops: m.laptop ? [m.laptop.title] : ["Certified Refurbished Laptop"],
        dateTimeIST: dateFormatted,
        timeSlot: "Scheduled Slot",
        status: m.status as any,
        assignedStaff: "Vikas Sharma",
        notes: m.customerNotes || m.internalNotes || "WhatsApp Video Inspection Request",
        notificationLogs: [
          { channel: "WHATSAPP", status: "DELIVERED", sentAt: "Just now" },
          { channel: "EMAIL", status: "SENT", sentAt: "Just now" },
        ],
      };
    });

    return NextResponse.json({ meetings: formatted });
  } catch (error) {
    console.error("Error fetching admin meetings:", error);
    return NextResponse.json({ meetings: [] });
  }
}
