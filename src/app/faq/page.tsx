import React from "react";
import { prisma } from "@/lib/prisma";
import { FaqPageClient } from "./faq-page-client";

export const metadata = {
  title: "Frequently Asked Questions (FAQ) | Neoatom Biztech",
  description: "Find clear answers on our 7-day replacement window, warranty coverage, unboxing video policy, payments, and live video demo process.",
};

export default async function FaqPage() {
  const faqs = await prisma.faq.findMany({
    where: { active: true },
    orderBy: { displayOrder: "asc" },
  });

  // Generate FAQPage JSON-LD
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <FaqPageClient initialFaqs={faqs} />
      </div>
    </>
  );
}
