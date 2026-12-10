import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const reviews = await prisma.review.findMany({
      include: {
        laptop: true,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 100,
    });

    const formatted = reviews.map((r) => {
      const createdAtFormatted = new Intl.DateTimeFormat("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }).format(new Date(r.createdAt));

      return {
        id: r.id,
        customerName: r.authorName,
        customerEmail: `${r.authorName.toLowerCase().replace(/\s+/g, ".")}@example.com`,
        laptopModel: r.laptop?.modelName || "Certified Refurbished Laptop",
        rating: r.rating,
        title: r.title,
        comment: r.content,
        status: (r.status as any) || "APPROVED",
        createdAt: createdAtFormatted,
        isVerifiedPurchase: r.verifiedBuyer,
      };
    });

    return NextResponse.json({ success: true, reviews: formatted });
  } catch (error) {
    console.error("[Admin Reviews GET Error]", error);
    return NextResponse.json({ success: false, reviews: [] });
  }
}
