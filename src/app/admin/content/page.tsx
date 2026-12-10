import React from "react";
import { prisma } from "@/lib/prisma";
import { AdminContentClient } from "./content-client";

export const dynamic = "force-dynamic";

export default async function AdminContentPage() {
  const [reviews, faqs, settings] = await Promise.all([
    prisma.review.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.faq.findMany({ orderBy: { displayOrder: "asc" } }),
    prisma.siteSetting.findMany(),
  ]);

  return (
    <div className="space-y-6">
      <AdminContentClient reviews={reviews} faqs={faqs} settings={settings} />
    </div>
  );
}
