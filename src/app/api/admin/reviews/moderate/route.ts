import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { reviewId, status } = await req.json();
    if (!reviewId || !status) {
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }

    const updated = await prisma.review.update({
      where: { id: reviewId },
      data: { status },
    });

    return NextResponse.json({ success: true, review: updated });
  } catch (err) {
    return NextResponse.json({ error: "Failed to moderate review" }, { status: 500 });
  }
}
