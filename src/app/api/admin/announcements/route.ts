import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

const DEFAULT_ANNOUNCEMENTS = [
  "⚡ 7-Day Replacement or Full Return Guarantee",
  "🛡️ Up to 12 Months Hardware Service Warranty",
  "🎉 Flat ₹500 OFF on all Prepaid Orders! Code: NEO500",
  "✨ Certified Business Refurbished Laptops: Save up to 70% vs MRP",
  "📞 Need Help? Call/WhatsApp: +91 89208 29542 (Mon-Sat 10am-6pm)",
];

export async function GET() {
  try {
    const setting = await prisma.siteSetting.findUnique({
      where: { key: "announcements" },
    });

    let announcements = DEFAULT_ANNOUNCEMENTS;
    if (setting && setting.value) {
      try {
        const parsed = JSON.parse(setting.value);
        if (Array.isArray(parsed) && parsed.length > 0) {
          announcements = parsed;
        }
      } catch (e) {
        console.error("Failed to parse announcements JSON", e);
      }
    }

    return NextResponse.json({ success: true, announcements });
  } catch (error) {
    console.error("[Admin Announcements GET Error]", error);
    return NextResponse.json({ success: true, announcements: DEFAULT_ANNOUNCEMENTS });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { announcements } = body;

    if (!Array.isArray(announcements)) {
      return NextResponse.json(
        { success: false, error: "Invalid announcements data. Expected an array of strings." },
        { status: 400 }
      );
    }

    // Filter out empty lines
    const cleanAnnouncements = announcements
      .map((item) => (typeof item === "string" ? item.trim() : ""))
      .filter((item) => item.length > 0);

    await prisma.siteSetting.upsert({
      where: { key: "announcements" },
      update: {
        value: JSON.stringify(cleanAnnouncements),
        updatedAt: new Date(),
      },
      create: {
        key: "announcements",
        value: JSON.stringify(cleanAnnouncements),
        description: "Scrolling announcement ticker text items at the top of the website",
      },
    });

    return NextResponse.json({
      success: true,
      message: "Continuous announcement line updated successfully",
      announcements: cleanAnnouncements,
    });
  } catch (error: any) {
    console.error("[Admin Announcements POST Error]", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update announcements" },
      { status: 500 }
    );
  }
}
