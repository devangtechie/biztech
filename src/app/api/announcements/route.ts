import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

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
        console.error("Failed to parse announcements", e);
      }
    }

    return NextResponse.json(
      { success: true, announcements },
      {
        headers: {
          "Cache-Control": "public, s-maxage=10, stale-while-revalidate=30",
        },
      }
    );
  } catch (error) {
    return NextResponse.json({ success: true, announcements: DEFAULT_ANNOUNCEMENTS });
  }
}
