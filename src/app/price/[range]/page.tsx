import React from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { CatalogPageLayout } from "@/components/shop/catalog-page-layout";
import { PriceBandRichContent } from "@/components/shop/catalog-rich-content";

interface PriceRangePageProps {
  params: {
    range: string;
  };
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
}

export async function generateMetadata({ params }: PriceRangePageProps) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://biztechsolutions.in";
  const rangeSlug = params.range.toLowerCase();
  const priceBand = await prisma.priceBand.findUnique({
    where: { slug: rangeSlug },
  });
  if (!priceBand) return { title: "Refurbished Laptops by Price | Biztech Solutions" };

  const title = `Refurbished Laptops ${priceBand.label} in India | Certified Deals`;
  const description = `Shop top-rated certified refurbished laptops ${priceBand.label} with warranty, SSD storage, genuine charger, and 7-day replacement from Biztech Solutions, Nehru Place.`;
  const canonicalUrl = `${baseUrl}/price/${rangeSlug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Biztech Solutions",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function PriceRangePage({
  params,
  searchParams,
}: PriceRangePageProps) {
  const rangeSlug = params.range.toLowerCase();
  const priceBand = await prisma.priceBand.findUnique({
    where: { slug: rangeSlug },
  });

  if (!priceBand) {
    notFound();
  }

  const basePath = `/price/${rangeSlug}`;

  return (
    <CatalogPageLayout
      title={`Refurbished Laptops ${priceBand.label}`}
      subtitle={`Explore certified business, student, and coding laptops ${priceBand.label}. Inspected with high-speed SSDs, genuine chargers, 7-day replacement guarantee, and full GST invoice.`}
      badge="Budget Collection"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Shop by Price", href: "/laptops" },
        { label: priceBand.label },
      ]}
      basePath={basePath}
      baseWhere={{
        sellingPricePaise: { lte: priceBand.maxPrice },
      }}
      searchParams={searchParams}
      richContent={
        <PriceBandRichContent
          priceLabel={priceBand.label}
          priceNumber={priceBand.maxPrice / 100}
        />
      }
    />
  );
}
