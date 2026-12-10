import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { meetingId, status } = await req.json();
    if (!meetingId || !status) {
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }

    const updated = await prisma.videoMeeting.update({
      where: { id: meetingId },
      data: { status },
    });

    return NextResponse.json({ success: true, meeting: updated });
  } catch (err) {
    return NextResponse.json({ error: "Failed to update meeting status" }, { status: 500 });
  }
}
