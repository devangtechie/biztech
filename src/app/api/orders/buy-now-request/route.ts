import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { generateMeetingToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      customerName = "Direct Buyer",
      customerPhone,
      laptopId,
      laptopTitle,
      paymentOption,
      preferredCallTime,
      depositAmount,
      balanceAmount,
      totalAmount,
    } = body;

    if (!customerPhone) {
      return NextResponse.json({ error: "WhatsApp phone number is required" }, { status: 400 });
    }

    const meetingToken = generateMeetingToken();
    const now = new Date();
    const endAt = new Date(now.getTime() + 30 * 60000);

    // Record in VideoMeeting table so it appears in Admin Meetings/Calls Console
    const meeting = await prisma.videoMeeting.create({
      data: {
        meetingToken,
        customerName: customerName.trim() || "Valued Buyer",
        customerPhone: customerPhone.trim(),
        customerEmail: "whatsapp-buyer@biztech.in",
        laptopId: laptopId || null,
        scheduledAt: now,
        endAt,
        status: "SCHEDULED",
        customerNotes: `Buy It Now Request — Payment: ${paymentOption === "FULL" ? "Full Payment" : `5% Partial COD (Deposit: Rs. ${depositAmount}, Balance: Rs. ${balanceAmount})`} | Scheduled Video Call: ${preferredCallTime} | Total: Rs. ${totalAmount}`,
        userConsentGiven: true,
      },
    });

    return NextResponse.json({
      success: true,
      meetingId: meeting.id,
      meetingToken,
    });
  } catch (error) {
    console.error("Error creating buy-now request:", error);
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
  }
}
