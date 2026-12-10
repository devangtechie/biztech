import React from "react";
import { CatalogPageLayout } from "@/components/shop/catalog-page-layout";
import { GamingRichContent } from "@/components/shop/catalog-rich-content";

export const revalidate = 60;

export const metadata = {
  title: "Certified Refurbished Gaming Laptops in India | Dedicated Nvidia GPUs",
  description:
    "Buy certified refurbished gaming laptops with dedicated Nvidia GeForce RTX and GTX GPUs, 120Hz-144Hz high refresh displays, serviced thermals, and warranty from Nehru Place, New Delhi.",
};

export default function GamingLaptopsPage({
  searchParams,
}: {
  searchParams: {
    q?: string;
    brand?: string;
    type?: string;
    ram?: string;
    ssd?: string;
    processor?: string;
    screen?: string;
    stock?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
  };
}) {
  return (
    <CatalogPageLayout
      title="Certified Refurbished Gaming Laptops"
      subtitle="High-performance systems engineered for gaming, 3D rendering, machine learning, and heavy video editing. Every machine passes a 60-minute FurMark GPU stress benchmark and dual-fan thermal repasting with high-grade compound."
      badge="Gaming & High FPS"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Gaming Laptops" },
      ]}
      basePath="/gaming"
      baseWhere={{
        OR: [
          { gpu: { contains: "Nvidia" } },
          { gpu: { contains: "GeForce" } },
          { gpu: { contains: "RTX" } },
          { gpu: { contains: "GTX" } },
          { title: { contains: "Gaming" } },
          { brandName: "Asus" },
        ],
      }}
      searchParams={searchParams}
      richContent={<GamingRichContent />}
    />
  );
}
