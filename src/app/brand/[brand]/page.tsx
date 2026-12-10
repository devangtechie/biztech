import React from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { CatalogPageLayout } from "@/components/shop/catalog-page-layout";
import { MacbookRichContent } from "@/components/shop/catalog-rich-content";

interface BrandPageProps {
  params: {
    brand: string;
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

export async function generateMetadata({ params }: BrandPageProps) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://biztechsolutions.in";
  const brandSlug = params.brand.toLowerCase();
  const brand = await prisma.brand.findUnique({
    where: { slug: brandSlug },
  });
  if (!brand) return { title: "Brand Not Found | Biztech Solutions" };

  const title = `Refurbished ${brand.name} Laptops in India | Up to 70% Off with Warranty`;
  const description = `Shop certified refurbished ${brand.name} business laptops at Biztech Solutions, Nehru Place. 7-day replacement, up to 1-year service warranty, Pan-India shipping.`;
  const canonicalUrl = `${baseUrl}/brand/${brand.slug}`;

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

export default async function BrandCollectionPage({
  params,
  searchParams,
}: BrandPageProps) {
  const brandSlug = params.brand.toLowerCase();
  const brand = await prisma.brand.findUnique({
    where: { slug: brandSlug },
  });

  if (!brand) {
    notFound();
  }

  const isApple = brand.slug === "apple";
  const basePath = `/brand/${brandSlug}`;

  return (
    <CatalogPageLayout
      title={`Refurbished ${brand.name} ${isApple ? "MacBooks" : "Laptops"}`}
      subtitle={`Explore certified refurbished ${brand.name} ${
        isApple ? "MacBook Air and MacBook Pro" : "enterprise business"
      } laptops with authentic chargers, SSD performance, 7-day replacement guarantee, and full GST invoice.`}
      badge={isApple ? "Apple Certified" : `${brand.name} Business`}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Brands", href: "/laptops" },
        { label: brand.name },
      ]}
      basePath={basePath}
      baseWhere={{ brandName: brand.name }}
      searchParams={searchParams}
      richContent={isApple ? <MacbookRichContent /> : undefined}
    />
  );
}
