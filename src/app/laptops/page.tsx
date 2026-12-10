import React from "react";
import { prisma } from "@/lib/prisma";
import { LaptopCard } from "@/components/laptop-card";
import { LaptopFilters } from "@/components/shop/laptop-filters";
import { LaptopSort } from "@/components/shop/laptop-sort";
import { CompactPincodeCheck } from "@/components/shop/compact-pincode-check";
import { Laptop as LaptopIcon } from "lucide-react";

interface ShopPageProps {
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
}

export const dynamic = "force-dynamic";

export default async function ShopPage({ searchParams }: ShopPageProps) {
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
  };

  const orConditions: any[] = [];

  // 1. Text Search Query
  if (q) {
    orConditions.push(
      { title: { contains: q } },
      { modelName: { contains: q } },
      { processor: { contains: q } },
      { shortDescription: { contains: q } }
    );
  }

  // 2. Brand Filter (supporting multi-brand e.g. "apple,dell")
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

  // 3. Laptop Type Filter (e.g. "business,coding,gaming,student,cad,touchscreen")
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

  // Category gaming shortcut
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

  // 4. RAM Filter (e.g. "8gb,16gb,32gb,up_to_16gb")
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

  // 5. SSD Storage Filter (e.g. "128gb,256gb,512gb,1tb")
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

  // 6. Processor Family Filter (e.g. "ryzen,m1,i3,i5,i7,i9")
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

  // 7. Screen Size Filter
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

  // 8. Stock Filter (in stock / out of stock)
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

  // 9. Price Range Filters (From - To)
  const minP = parseInt(minPrice || "0", 10);
  const maxP = parseInt(maxPrice || (price ? String(parseInt(price, 10)) : "134000"), 10);
  if (!isNaN(minP) && !isNaN(maxP) && (minP > 0 || maxP < 134000)) {
    where.sellingPricePaise = {
      gte: minP * 100,
      lte: maxP * 100,
    };
  }

  if (grade) {
    where.grade = grade;
  }

  if (touch === "true") {
    where.touchScreen = true;
  }

  if (orConditions.length > 0) {
    where.OR = orConditions;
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
  } else {
    orderBy.push({ viewsCount: "desc" });
  }

  const laptops = await prisma.laptop.findMany({
    where,
    include: { images: { orderBy: { displayOrder: "asc" }, take: 2 } },
    orderBy,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Heading & Breadcrumb */}
      <div className="mb-6">
        <div className="text-xs text-slate-400 mb-1">
          <span>Home</span> &gt; <span className="text-primary font-semibold">Refurbished Laptops</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Certified Refurbished Laptops
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Showing {laptops.length} certified refurbished business laptops with up to 12 months warranty.
            </p>
          </div>

          <LaptopSort currentSort={sort} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Column: Filter Sidebar */}
        <aside className="lg:col-span-1">
          <LaptopFilters />
        </aside>

        {/* Right Column: Laptops Grid */}
        <main className="lg:col-span-3">
          <CompactPincodeCheck className="mb-6" />

          {laptops.length === 0 ? (
            <div className="bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 rounded-3xl p-12 text-center">
              <LaptopIcon className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                No matching refurbished laptops found
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
                Try clearing some filters or searching for another processor or brand (e.g. ThinkPad, Latitude, i5, 16GB RAM).
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-6">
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
          )}
        </main>
      </div>
    </div>
  );
}
