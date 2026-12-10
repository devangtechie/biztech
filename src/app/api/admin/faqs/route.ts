import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const faqs = await prisma.faq.findMany({
      orderBy: { displayOrder: "asc" },
    });

    const formatted = faqs.map((f) => ({
      id: f.id,
      category: f.category,
      question: f.question,
      answer: f.answer,
      order: f.displayOrder,
      active: f.active,
    }));

    return NextResponse.json({ success: true, faqs: formatted });
  } catch (error: any) {
    console.error("[Admin FAQs GET Error]", error);
    return NextResponse.json({ success: false, faqs: [] });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, category, question, answer, order } = body;

    if (id && id.length > 10) {
      const updated = await prisma.faq.update({
        where: { id },
        data: {
          category: category || "General",
          question,
          answer,
          displayOrder: order || 0,
        },
      });
      return NextResponse.json({ success: true, faq: updated });
    } else {
      const created = await prisma.faq.create({
        data: {
          category: category || "General",
          question,
          answer,
          displayOrder: order || 0,
          active: true,
        },
      });
      return NextResponse.json({ success: true, faq: created });
    }
  } catch (error: any) {
    console.error("[Admin FAQs POST Error]", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, error: "ID required" }, { status: 400 });

    await prisma.faq.delete({ where: { id } });
    return NextResponse.json({ success: true, message: "FAQ deleted" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
