import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const token = searchParams.get("token");

    if (!token) {
      return NextResponse.json({ error: "Token is required" }, { status: 400 });
    }

    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const rateLimit = checkRateLimit(`meet_token_${ip}`, 30, 60000);
    if (!rateLimit.success) {
      return NextResponse.json({ error: "Too many requests. Please wait." }, { status: 429 });
    }

    const meeting = await prisma.videoMeeting.findUnique({
      where: { meetingToken: token },
      include: {
        laptop: {
          select: {
            id: true,
            title: true,
            modelName: true,
            brand: true,
            grade: true,
            sellingPricePaise: true,
            processor: true,
            ramGb: true,
            storageGb: true,
            storageType: true,
            displaySizeInches: true,
            batteryHealthPercent: true,
          },
        },
      },
    });

    if (!meeting) {
      return NextResponse.json({ error: "Meeting not found or expired" }, { status: 404 });
    }

    // In production with LiveKit configured:
    // const roomToken = await generateLiveKitToken({ room: meeting.meetingToken, identity: meeting.customerName });
    // In local / standard mode:
    const livekitConfigured = Boolean(
      process.env.LIVEKIT_API_KEY && process.env.LIVEKIT_API_SECRET && process.env.LIVEKIT_URL
    );

    return NextResponse.json({
      success: true,
      meeting: {
        id: meeting.id,
        meetingToken: meeting.meetingToken,
        customerName: meeting.customerName,
        scheduledAt: meeting.scheduledAt,
        endAt: meeting.endAt,
        status: meeting.status,
        laptop: meeting.laptop,
      },
      room: {
        provider: livekitConfigured ? "livekit" : "webrtc_direct",
        roomName: `neoatom-${meeting.meetingToken}`,
        isLiveKitConfigured: livekitConfigured,
        iceServers: [
          { urls: "stun:stun.l.google.com:19302" },
          { urls: "stun:stun1.l.google.com:19302" },
        ],
      },
    });
  } catch (error) {
    console.error("Meeting token error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
