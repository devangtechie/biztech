import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { VideoDemoBookingSchema } from "@/lib/validation";
import { generateMeetingToken } from "@/lib/auth";
import { sendWhatsAppNotification, sendEmailNotification, generateIcsCalendar } from "@/lib/notifications";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const rateLimit = checkRateLimit(`demo_${ip}`, 8, 60000);
    if (!rateLimit.success) {
      return NextResponse.json({ error: "Too many booking attempts. Please wait." }, { status: 429 });
    }

    const body = await req.json();
    const parsed = VideoDemoBookingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Validation failed" }, { status: 400 });
    }

    const {
      customerName,
      customerPhone,
      customerEmail,
      laptopId,
      scheduledDate,
      scheduledTimeSlot,
      customerNotes,
      userConsentGiven,
    } = parsed.data;

    // Calculate start and end Date
    const scheduledAt = new Date(`${scheduledDate}T11:30:00Z`);
    const endAt = new Date(scheduledAt.getTime() + 20 * 60000); // 20-min slot

    const meetingToken = generateMeetingToken();

    const meeting = await prisma.videoMeeting.create({
      data: {
        meetingToken,
        customerName,
        customerPhone,
        customerEmail,
        laptopId,
        scheduledAt,
        endAt,
        customerNotes: customerNotes || null,
        userConsentGiven,
        status: "SCHEDULED",
      },
      include: { laptop: true },
    });

    const joinUrl = `${process.env.NEXT_PUBLIC_APP_URL || "https://neoatom.in"}/meet/${meetingToken}`;

    // Dispatch WhatsApp Notification (Non-blocking)
    sendWhatsAppNotification({
      toPhone: customerPhone,
      templateName: "live_laptop_demo_confirmation",
      parameters: {
        name: customerName,
        laptop: meeting.laptop?.title || "Refurbished Laptop",
        slot: `${scheduledDate} at ${scheduledTimeSlot}`,
        link: joinUrl,
      },
    }).catch(console.error);

    // Dispatch Email with .ics Calendar (Non-blocking)
    const ics = generateIcsCalendar(
      `Live Demo: ${meeting.laptop?.title || "Refurbished Laptop"}`,
      `Private 1-on-1 video inspection with Neoatom Biztech Solutions Nehru Place technician.`,
      scheduledAt,
      endAt,
      joinUrl
    );

    sendEmailNotification({
      toEmail: customerEmail,
      subject: `Confirmed: Live Laptop Demo for ${meeting.laptop?.modelName || "Laptop"} - Neoatom Biztech`,
      htmlContent: `<p>Dear ${customerName},</p><p>Your live laptop video demo is confirmed for ${scheduledDate} at ${scheduledTimeSlot} IST.</p><p><a href="${joinUrl}">Click here to join demo room</a></p>`,
      calendarIcs: ics,
    }).catch(console.error);

    return NextResponse.json({ success: true, meeting });
  } catch (err) {
    console.error("[Booking API Error]", err);
    return NextResponse.json({ error: "Failed to schedule meeting" }, { status: 500 });
  }
}
