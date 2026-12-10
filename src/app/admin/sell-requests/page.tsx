import React from "react";
import { prisma } from "@/lib/prisma";
import { AdminSellRequestsClient } from "./sell-requests-client";

export const dynamic = "force-dynamic";

export default async function AdminSellRequestsPage() {
  const requests = await prisma.sellRequest.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <AdminSellRequestsClient initialRequests={requests} />
    </div>
  );
}
