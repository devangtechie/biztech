import React from "react";
import { prisma } from "@/lib/prisma";
import { ReviewsPageClient } from "./reviews-page-client";

export const metadata = {
  title: "Customer Reviews & Ratings | Neoatom Biztech Solutions",
  description: "Read verified customer reviews from students, developers, and remote workers who bought refurbished laptops from Neoatom Biztech in Nehru Place, New Delhi.",
};

export default async function ReviewsPage() {
  const reviews = await prisma.review.findMany({
    where: { status: "APPROVED" },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <ReviewsPageClient initialReviews={reviews} />
    </div>
  );
}
