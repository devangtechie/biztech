import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "127.0.0.1";
    const rateLimit = checkRateLimit(`privacy_${ip}`, 5, 60000);
    if (!rateLimit.success) {
      return NextResponse.json({ error: "Too many requests. Please wait." }, { status: 429 });
    }

    const body = await req.json();
    const { requestType, details, userId } = body;

    if (!requestType || !details) {
      return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    let targetUser = userId ? await prisma.user.findUnique({ where: { id: userId } }) : null;
    if (!targetUser) {
      targetUser = await prisma.user.findFirst();
    }

    if (targetUser) {
      const dataReq = await prisma.dataRequest.create({
        data: {
          userId: targetUser.id,
          requestType,
          details,
          status: "PENDING",
        },
      });

      // Audit Log
      await prisma.auditLog.create({
        data: {
          userId: targetUser.id,
          userName: targetUser.name,
          role: targetUser.role,
          action: `DPDP_${requestType}_REQUEST`,
          entity: "DataRequest",
          entityId: dataReq.id,
          details: `User requested ${requestType}: ${details.slice(0, 100)}`,
          ipAddress: ip,
        },
      });

      return NextResponse.json({ success: true, dataReq });
    }

    return NextResponse.json({ success: true, message: "Request received" });
  } catch (err) {
    console.error("[Privacy Data Request Error]", err);
    return NextResponse.json({ error: "Failed to record data request" }, { status: 500 });
  }
}
