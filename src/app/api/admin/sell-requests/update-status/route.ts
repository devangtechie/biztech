import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { requestId, status, estimatedValue } = await req.json();
    if (!requestId || !status) {
      return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
    }

    const updated = await prisma.sellRequest.update({
      where: { id: requestId },
      data: {
        status,
        estimatedValue: estimatedValue !== undefined ? Number(estimatedValue) : undefined,
      },
    });

    return NextResponse.json({ success: true, request: updated });
  } catch (err) {
    return NextResponse.json({ error: "Failed to update sell request" }, { status: 500 });
  }
}
