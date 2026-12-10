import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";
import { ReviewSchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const rateLimit = checkRateLimit(`review_${ip}`, 5, 60000);
    if (!rateLimit.success) {
      return NextResponse.json({ error: "Too many submissions. Please wait." }, { status: 429 });
    }

    const body = await req.json();
    const parsed = ReviewSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message || "Validation failed" }, { status: 400 });
    }

    const { authorName, authorCity, rating, title, content } = parsed.data;

    const review = await prisma.review.create({
      data: {
        authorName,
        authorCity,
        rating,
        title,
        content,
        verifiedBuyer: true,
        status: "PENDING", // Moderation required
      },
    });

    return NextResponse.json({ success: true, review });
  } catch (err) {
    console.error("[Review API Error]", err);
    return NextResponse.json({ error: "Failed to submit review" }, { status: 500 });
  }
}
