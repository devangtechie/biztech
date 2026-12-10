import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { LaptopCard } from "@/components/laptop-card";
import { LaptopFilters } from "@/components/shop/laptop-filters";
import { LaptopSort } from "@/components/shop/laptop-sort";
import { CompactPincodeCheck } from "@/components/shop/compact-pincode-check";
import { ChevronRight, RotateCcw, Sparkles } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface CatalogPageLayoutProps {
  title: string;
  subtitle?: string;
  badge?: string;
  breadcrumbs: BreadcrumbItem[];
  basePath: string;
  baseWhere?: any;
  searchParams: {
    q?: string;
    brand?: string;
    type?: string;
    ram?: string;
    ssd?: string;
    storage?: string;
    processor?: string;
    screen?: string;
    stock?: string;
    minPrice?: string;
    maxPrice?: string;
    price?: string;
    grade?: string;
    touch?: string;
    inStockOnly?: string;
    sort?: string;
    matchAll?: string;
    category?: string;
  };
  richContent?: React.ReactNode;
}

export async function CatalogPageLayout({
  title,
  subtitle,
  badge,
  breadcrumbs,
  basePath,
  baseWhere = {},
  searchParams,
  richContent,
}: CatalogPageLayoutProps) {
  const {
    q,
    brand,
    type,
    ram,
    ssd,
    storage,
    processor,
    screen,
    stock,
    minPrice,
    maxPrice,
    price,
    grade,
    touch,
    inStockOnly,
    sort = "relevance",
    category,
  } = searchParams;

  // Build Prisma where clause
  const where: any = {
    status: { in: ["AVAILABLE", "SOLD"] },
    ...baseWhere,
  };

  const orConditions: any[] = [];

  // Text search
  if (q) {
    orConditions.push(
      { title: { contains: q } },
      { modelName: { contains: q } },
      { processor: { contains: q } },
      { shortDescription: { contains: q } }
    );
  }

  // Brand Filter
  if (brand && brand !== "all") {
    const brandList = brand.split(",").filter(Boolean);
    const brandMap: Record<string, string> = {
      apple: "Apple",
      dell: "Dell",
      hp: "HP",
      lenovo: "Lenovo",
      asus: "Asus",
    };
    const mappedBrands = brandList.map((b) => brandMap[b.toLowerCase()] || b);
    where.brandName = { in: mappedBrands };
  }

  // Type Filter
  if (type) {
    const typeList = type.split(",").filter(Boolean);
    for (const t of typeList) {
      if (t === "gaming") {
        orConditions.push(
          { gpu: { contains: "Nvidia" } },
          { gpu: { contains: "GeForce" } },
          { gpu: { contains: "RTX" } },
          { gpu: { contains: "GTX" } },
          { title: { contains: "Gaming" } }
        );
      } else if (t === "coding") {
        orConditions.push({ ramGb: { gte: 16 } });
      } else if (t === "student") {
        orConditions.push({ sellingPricePaise: { lte: 3500000 } });
      } else if (t === "business") {
        orConditions.push({ brandName: { in: ["Dell", "HP", "Lenovo"] } });
      } else if (t === "touchscreen") {
        where.touchScreen = true;
      } else if (t === "deals") {
        orConditions.push({ isExclusiveDeal: true });
      } else if (t === "video_editing") {
        orConditions.push({ ramGb: { gte: 16 } });
      } else if (t === "cad") {
        orConditions.push({ gpu: { contains: "Nvidia" } });
      } else if (t === "touchbar") {
        orConditions.push({ title: { contains: "MacBook Pro" } });
      } else if (t === "multitasking") {
        orConditions.push({ ramGb: { gte: 16 } });
      } else if (t === "graphic_design") {
        orConditions.push({ displaySizeInches: { gte: 14 } });
      }
    }
  }

  // Category shortcut
  if (category === "gaming") {
    orConditions.push(
      { gpu: { contains: "Nvidia" } },
      { gpu: { contains: "GeForce" } },
      { gpu: { contains: "GTX" } },
      { gpu: { contains: "RTX" } },
      { title: { contains: "Gaming" } },
      { brandName: "Asus" }
    );
  }

  // RAM Filter
  if (ram) {
    const ramList = ram.split(",").filter(Boolean);
    const ramNumbers: number[] = [];
    for (const r of ramList) {
      if (r === "8gb" || r === "8" || r === "8gb_unified") ramNumbers.push(8);
      if (r === "16gb" || r === "16" || r === "up_to_16gb" || r === "up_to_16gb_ddr4") ramNumbers.push(16);
      if (r === "32gb" || r === "32" || r === "up_to_32gb" || r === "up_to_40gb_ddr4") ramNumbers.push(32);
      if (r === "up_to_64gb" || r === "64") ramNumbers.push(64);
      if (r === "up_to_128gb" || r === "128") ramNumbers.push(128);
    }
    if (ramNumbers.length > 0) {
      where.ramGb = { in: Array.from(new Set(ramNumbers)) };
    }
  }

  // SSD Storage Filter
  if (ssd || storage) {
    const ssdList = (ssd || storage || "").split(",").filter(Boolean);
    const ssdNumbers: number[] = [];
    for (const s of ssdList) {
      if (s === "128gb" || s === "128") ssdNumbers.push(128);
      if (s === "250gb" || s === "250") ssdNumbers.push(250);
      if (s === "256gb" || s === "256") ssdNumbers.push(256);
      if (s === "512gb" || s === "512") ssdNumbers.push(512);
      if (s === "1tb" || s === "1000" || s === "1024") {
        ssdNumbers.push(1000);
        ssdNumbers.push(1024);
      }
    }
    if (ssdNumbers.length > 0) {
      where.storageGb = { in: Array.from(new Set(ssdNumbers)) };
    }
  }

  // Processor Family Filter
  if (processor) {
    const procList = processor.split(",").filter(Boolean);
    for (const p of procList) {
      if (p === "ryzen") orConditions.push({ processor: { contains: "Ryzen" } });
      if (p === "m1") orConditions.push({ processor: { contains: "M1" } });
      if (p === "i3") orConditions.push({ processor: { contains: "i3" } });
      if (p === "i5") orConditions.push({ processor: { contains: "i5" } });
      if (p === "i7") orConditions.push({ processor: { contains: "i7" } });
      if (p === "i9") orConditions.push({ processor: { contains: "i9" } });
    }
  }

  // Screen Size Filter
  if (screen) {
    const screenList = screen.split(",").filter(Boolean);
    for (const sc of screenList) {
      if (sc === "14") orConditions.push({ displaySizeInches: 14.0 });
      else if (sc === "15.6") orConditions.push({ displaySizeInches: 15.6 });
      else if (sc === "13.3") orConditions.push({ displaySizeInches: 13.3 });
      else if (sc === "12.5") orConditions.push({ displaySizeInches: 12.5 });
      else if (sc === "15") orConditions.push({ displaySizeInches: 15.0 });
      else if (sc === "16" || sc === "16_retina") orConditions.push({ displaySizeInches: 16.0 });
      else if (sc === "13" || sc === "13_retina") orConditions.push({ displaySizeInches: 13.0 });
      else if (sc === "13.6") orConditions.push({ displaySizeInches: 13.6 });
      else if (sc === "16.2") orConditions.push({ displaySizeInches: 16.2 });
      else if (sc === "11") orConditions.push({ displaySizeInches: 11.6 });
    }
  }

  // Stock Filter
  if (stock) {
    const stockList = stock.split(",").filter(Boolean);
    if (stockList.includes("in") && !stockList.includes("out")) {
      where.inStock = true;
    } else if (stockList.includes("out") && !stockList.includes("in")) {
      where.inStock = false;
    }
  } else if (inStockOnly === "true") {
    where.inStock = true;
  }

  // Price Range
  const minP = parseInt(minPrice || "0", 10);
  const maxP = parseInt(maxPrice || (price ? String(parseInt(price, 10)) : "134000"), 10);
  if (!isNaN(minP) && !isNaN(maxP) && (minP > 0 || maxP < 134000)) {
    // If baseWhere already had sellingPricePaise, combine it
    if (where.sellingPricePaise && where.sellingPricePaise.lte) {
      where.sellingPricePaise = {
        gte: minP * 100,
        lte: Math.min(where.sellingPricePaise.lte, maxP * 100),
      };
    } else {
      where.sellingPricePaise = {
        gte: minP * 100,
        lte: maxP * 100,
      };
    }
  }

  if (grade) where.grade = grade;
  if (touch === "true") where.touchScreen = true;

  if (orConditions.length > 0) {
    if (where.OR) {
      where.AND = [{ OR: where.OR }, { OR: orConditions }];
      delete where.OR;
    } else {
      where.OR = orConditions;
    }
  }

  // Sorting
  const orderBy: any = [{ inStock: "desc" }];
  if (sort === "price-low") {
    orderBy.push({ sellingPricePaise: "asc" });
  } else if (sort === "price-high") {
    orderBy.push({ sellingPricePaise: "desc" });
  } else if (sort === "rating") {
    orderBy.push({ ratingAverage: "desc" });
  } else if (sort === "discount") {
    orderBy.push({ discountPercent: "desc" });
  } else if (sort === "newest") {
    orderBy.push({ createdAt: "desc" });
  } else {
    orderBy.push({ viewsCount: "desc" });
  }

  const laptops = await prisma.laptop.findMany({
    where,
    include: { images: { orderBy: { displayOrder: "asc" }, take: 2 } },
    orderBy,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-xs text-slate-500 mb-6 flex-wrap">
        {breadcrumbs.map((b, idx) => (
          <React.Fragment key={idx}>
            {b.href ? (
              <Link href={b.href} className="hover:text-primary transition-colors">
                {b.label}
              </Link>
            ) : (
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                {b.label}
              </span>
            )}
            {idx < breadcrumbs.length - 1 && (
              <ChevronRight className="w-3 h-3 text-slate-400" />
            )}
          </React.Fragment>
        ))}
      </nav>

      {/* Header Banner */}
      <div className="mb-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              {badge && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-[11px] font-bold">
                  <Sparkles className="w-3 h-3" /> {badge}
                </span>
              )}
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
                {laptops.length} {laptops.length === 1 ? "Product" : "Products"} Available
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-3xl leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <LaptopSort currentSort={sort} basePath={basePath} />
          </div>
        </div>
      </div>

      {/* Inline Pincode Checker */}
      <CompactPincodeCheck className="mb-8" />

      {/* Two Column Layout: Filter Sidebar (Left) + Grid (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Filter Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-28">
            <LaptopFilters basePath={basePath} />
          </div>
        </aside>

        {/* Right Product Grid */}
        <div className="lg:col-span-3">
          {laptops.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
              {laptops.map((laptop) => (
                <LaptopCard
                  key={laptop.id}
                  id={laptop.id}
                  slug={laptop.slug}
                  title={laptop.title}
                  brandName={laptop.brandName}
                  modelName={laptop.modelName}
                  mrpPaise={laptop.mrpPaise}
                  sellingPricePaise={laptop.sellingPricePaise}
                  discountPercent={laptop.discountPercent}
                  grade={laptop.grade}
                  warrantyMonths={laptop.warrantyMonths}
                  processor={laptop.processor}
                  ramGb={laptop.ramGb}
                  storageGb={laptop.storageGb}
                  displaySizeInches={laptop.displaySizeInches}
                  inStock={laptop.inStock}
                  quantity={laptop.quantity}
                  status={laptop.status}
                  ratingAverage={laptop.ratingAverage}
                  reviewCount={laptop.reviewCount}
                  imageUrl={laptop.images[0]?.url}
                  secondaryImageUrl={laptop.images[1]?.url}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 px-4 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                <RotateCcw className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">
                No matching laptops found
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
                Try loosening your filter parameters (e.g. RAM, SSD, or brand) to view more available models in our Nehru Place inventory.
              </p>
              <div className="mt-5">
                <Link
                  href={basePath}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary-hover transition-colors shadow-sm"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset Filters
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Rich Informational & FAQ Content Below The Fold */}
      {richContent && (
        <div className="mt-16 pt-12 border-t border-slate-200 dark:border-slate-800">
          {richContent}
        </div>
      )}
    </div>
  );
}
