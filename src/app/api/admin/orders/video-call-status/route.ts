import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { orderId, videoCallDone, notes, staffName } = body;

    if (!orderId) {
      return NextResponse.json({ success: false, error: "Order ID is required" }, { status: 400 });
    }

    const order = await prisma.order.findUnique({
      where: { id: orderId },
    });

    if (!order) {
      return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 });
    }

    const currentNotes = order.notes || "";
    const statusTag = videoCallDone ? "[VIDEO_CALL:DONE]" : "[VIDEO_CALL:PENDING]";
    const cleanNotes = currentNotes.replace(/\[VIDEO_CALL:(DONE|PENDING)\].*?(\n|$)/g, "").trim();

    const timestamp = new Intl.DateTimeFormat("en-IN", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date());

    const updatedNotes = `${statusTag} Verified by ${staffName || "Staff"} at ${timestamp}${notes ? ` - ${notes}` : ""}\n${cleanNotes}`.trim();

    const updated = await prisma.order.update({
      where: { id: orderId },
      data: {
        notes: updatedNotes,
      },
    });

    // Record audit log
    await prisma.auditLog.create({
      data: {
        userName: staffName || "Store Admin",
        role: "ADMIN",
        action: videoCallDone ? "VIDEO_CALL_VERIFIED_DONE" : "VIDEO_CALL_MARKED_PENDING",
        entity: "Order",
        entityId: orderId,
        details: JSON.stringify({
          orderNumber: order.orderNumber,
          videoCallDone,
          timestamp,
        }),
      },
    });

    return NextResponse.json({
      success: true,
      videoCallDone,
      message: videoCallDone
        ? "Video call marked as DONE / Verified before dispatch"
        : "Video call marked as PENDING",
      notes: updatedNotes,
    });
  } catch (error: any) {
    console.error("[Video Call Status Error]", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
