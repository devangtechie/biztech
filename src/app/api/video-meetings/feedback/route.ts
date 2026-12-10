import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { checkRateLimit } from "@/lib/rate-limit";

const FeedbackSchema = z.object({
  meetingToken: z.string().min(10),
  rating: z.number().int().min(1).max(5),
  comment: z.string().max(1000).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const rateLimit = checkRateLimit(`feedback_${ip}`, 10, 60000);
    if (!rateLimit.success) {
      return NextResponse.json({ error: "Too many requests. Please wait." }, { status: 429 });
    }

    const body = await req.json();
    const parsed = FeedbackSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid feedback submission." }, { status: 400 });
    }

    const { meetingToken, rating, comment } = parsed.data;

    const meeting = await prisma.videoMeeting.findUnique({
      where: { meetingToken },
    });

    if (!meeting) {
      return NextResponse.json({ error: "Meeting not found." }, { status: 404 });
    }

    await prisma.videoMeeting.update({
      where: { meetingToken },
      data: {
        feedbackRating: rating,
        feedbackComment: comment || null,
        status: meeting.status === "SCHEDULED" ? "COMPLETED" : meeting.status,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Thank you for your feedback!",
    });
  } catch (error) {
    console.error("Feedback submission error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
