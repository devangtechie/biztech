import React from "react";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { CatalogPageLayout } from "@/components/shop/catalog-page-layout";
import {
  MacbookRichContent,
  GamingRichContent,
  PriceBandRichContent,
} from "@/components/shop/catalog-rich-content";

interface CollectionPageProps {
  params: {
    slug: string;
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

export async function generateMetadata({ params }: CollectionPageProps) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://biztechsolutions.in";
  const slug = params.slug.toLowerCase();

  let title = "Refurbished Laptops Collection | Biztech Solutions";
  let description = "Explore enterprise-grade refurbished business laptops with 6-12 months warranty, GST invoice, and fast pan-India shipping.";

  if (slug === "macbook") {
    title = "Refurbished MacBook Online in India | Apple MacBook Pro & Air";
    description = "Buy certified refurbished Apple MacBook Air & MacBook Pro laptops with warranty, Retina display, 7-day replacement, and free express delivery across India.";
  } else if (slug === "gaming-laptops") {
    title = "Refurbished Gaming Laptops in India | High FPS & Nvidia RTX";
    description = "Shop certified refurbished gaming laptops with dedicated Nvidia graphics, high refresh rate displays, and FurMark stress benchmark certification.";
  } else if (slug === "laptops") {
    title = "Buy Refurbished Laptops Online in India | Dell, HP, Lenovo, Mac";
    description = "Explore enterprise-grade refurbished business laptops with 6-12 months warranty, GST invoice, and fast pan-India shipping.";
  } else {
    const priceMatch = slug.match(/under-(\d+)/);
    if (priceMatch) {
      const num = parseInt(priceMatch[1], 10);
      const formatted = `₹${num.toLocaleString("en-IN")}`;
      title = `Refurbished Laptops Under ${formatted} in India | Certified Deals`;
      description = `Best certified refurbished laptops under ${formatted}. Inspected with SSDs, 7-day replacement, and warranty from Nehru Place, New Delhi.`;
    }
  }

  const canonicalUrl = `${baseUrl}/collections/${slug}`;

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

export default async function CollectionPage({
  params,
  searchParams,
}: CollectionPageProps) {
  const slug = params.slug.toLowerCase();
  const basePath = `/collections/${slug}`;

  // 1. MacBook Collection
  if (slug === "macbook") {
    return (
      <CatalogPageLayout
        title="Refurbished Apple MacBooks"
        subtitle="Certified refurbished Apple MacBook Pro and MacBook Air laptops with TrueTone Retina displays, audited battery health, genuine chargers, and 7-day replacement."
        badge="Apple Certified"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Collections", href: "/laptops" },
          { label: "MacBook" },
        ]}
        basePath={basePath}
        baseWhere={{ brandName: "Apple" }}
        searchParams={searchParams}
        richContent={<MacbookRichContent />}
      />
    );
  }

  // 2. Gaming Laptops Collection
  if (slug === "gaming-laptops") {
    return (
      <CatalogPageLayout
        title="Certified Refurbished Gaming Laptops"
        subtitle="High-performance gaming laptops with dedicated Nvidia GeForce RTX and GTX GPUs, 120Hz-144Hz panels, dual-fan thermal repasting, and FurMark stress testing."
        badge="Gaming & High FPS"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Collections", href: "/laptops" },
          { label: "Gaming Laptops" },
        ]}
        basePath={basePath}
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

  // 3. All Laptops Collection
  if (slug === "laptops") {
    return (
      <CatalogPageLayout
        title="All Refurbished Laptops"
        subtitle="Browse certified business and workstation laptops from Dell, HP, Lenovo, and Apple with 40-point diagnostics, GST invoice, and up to 1-year warranty."
        badge="Certified Collection"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Collections", href: "/laptops" },
          { label: "All Laptops" },
        ]}
        basePath={basePath}
        baseWhere={{}}
        searchParams={searchParams}
      />
    );
  }

  // 4. Price Bands: e.g. "refurbished-laptops-under-25000" or "under-25000"
  const priceMatch = slug.match(/under-(\d+)/);
  if (priceMatch) {
    const num = parseInt(priceMatch[1], 10);
    const label = `Under ₹${num.toLocaleString("en-IN")}`;
    const maxPaise = num * 100;

    return (
      <CatalogPageLayout
        title={`Refurbished Laptops ${label}`}
        subtitle={`Top-rated certified enterprise laptops ${label}. Tested for durability, SSD read/write speeds, genuine OEM chargers, and 7-day replacement guarantee.`}
        badge="Budget Collection"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Shop by Price", href: "/laptops" },
          { label },
        ]}
        basePath={basePath}
        baseWhere={{
          sellingPricePaise: { lte: maxPaise },
        }}
        searchParams={searchParams}
        richContent={
          <PriceBandRichContent priceLabel={label} priceNumber={num} />
        }
      />
    );
  }

  // Check if brand slug exists in database
  const brand = await prisma.brand.findUnique({
    where: { slug },
  });

  if (brand) {
    return (
      <CatalogPageLayout
        title={`Refurbished ${brand.name} Laptops`}
        subtitle={`Certified refurbished ${brand.name} laptops with high-speed SSDs, genuine chargers, 7-day replacement guarantee, and full GST invoice.`}
        badge={brand.name}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Brands", href: "/laptops" },
          { label: brand.name },
        ]}
        basePath={basePath}
        baseWhere={{ brandName: brand.name }}
        searchParams={searchParams}
      />
    );
  }

  notFound();
}
