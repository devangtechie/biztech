import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  try {
    const requests = await prisma.dataRequest.findMany({
      include: {
        user: {
          select: {
            name: true,
            email: true,
            phone: true,
          },
        },
      },
      orderBy: { requestedAt: "desc" },
      take: 100,
    });

    const formatted = requests.map((r) => {
      const typeMap: Record<string, string> = {
        DOWNLOAD_DATA: "ACCESS",
        RECTIFICATION: "CORRECTION",
        DELETION: "DELETION",
      };

      const requestedDate = new Date(r.requestedAt);
      const daysSince = Math.floor((Date.now() - requestedDate.getTime()) / (1000 * 60 * 60 * 24));
      const slaRemaining = Math.max(0, 30 - daysSince);

      const phone = r.user?.phone || "+91 9800000000";
      const phoneMasked = phone.replace(/(\d{2})\d{4}(\d{4})/, "$1xxxx$2");

      return {
        id: r.id,
        requestId: `DPDP-${r.requestedAt.getFullYear()}-${r.id.slice(0, 5).toUpperCase()}`,
        customerName: r.user?.name || "Customer",
        customerEmail: r.user?.email || "customer@example.com",
        phoneMasked,
        type: (typeMap[r.requestType] || r.requestType) as any,
        status: (r.status === "PROCESSING" ? "IN_PROGRESS" : r.status) as any,
        reason: r.details || "DPDP Act 2023 compliance inquiry",
        createdAt: new Intl.DateTimeFormat("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        }).format(requestedDate),
        slaDaysRemaining: slaRemaining,
      };
    });

    return NextResponse.json({ success: true, requests: formatted });
  } catch (error) {
    console.error("[Admin Privacy Requests GET Error]", error);
    return NextResponse.json({ success: false, requests: [] });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, status, responseNotes } = body;

    const dbStatus = status === "IN_PROGRESS" ? "PROCESSING" : status;

    const updated = await prisma.dataRequest.update({
      where: { id },
      data: {
        status: dbStatus,
        responseNotes: responseNotes || undefined,
        completedAt: status === "COMPLETED" ? new Date() : undefined,
      },
    });

    return NextResponse.json({ success: true, request: updated });
  } catch (error) {
    console.error("[Admin Privacy Request Update Error]", error);
    return NextResponse.json({ error: "Failed to update request status" }, { status: 500 });
  }
}
