import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { HeroSlider } from "@/components/home/hero-slider";
import { TrustStrip } from "@/components/home/trust-strip";
import { BudgetTiles } from "@/components/home/budget-tiles";
import { BentoStats } from "@/components/home/bento-stats";
import { WatchVideo } from "@/components/home/watch-video";
import { ReviewsCarousel } from "@/components/home/reviews-carousel";
import { FaqAccordion } from "@/components/home/faq-accordion";
import { LatestBlogs } from "@/components/home/latest-blogs";
import { GamingSection } from "@/components/home/gaming-section";
import { DeliveryCoverageSection } from "@/components/home/delivery-coverage-section";
import { CompareSection } from "@/components/home/compare-section";
import { LaptopCard } from "@/components/laptop-card";
import { ArrowRight, Sparkles, Flame } from "lucide-react";

export const revalidate = 60; // ISR cache revalidation

export default async function HomePage() {
  // Fetch products and interactive data with relations
  const [
    allLaptops,
    exclusiveDeals,
    bestsellers,
    appleLaptops,
    gamingLaptops,
    comparisonRows,
    serviceAreas,
    siteCounters,
    reviews,
    faqs,
    blogs,
  ] = await Promise.all([
    // Main featured catalog (active, available first)
    prisma.laptop.findMany({
      where: { status: "AVAILABLE" },
      include: { images: { orderBy: { displayOrder: "asc" }, take: 2 } },
      orderBy: { viewsCount: "desc" },
      take: 8,
    }),

    // Exclusive Deals
    prisma.laptop.findMany({
      where: { isExclusiveDeal: true, status: "AVAILABLE" },
      include: { images: { orderBy: { displayOrder: "asc" }, take: 2 } },
      take: 4,
    }),

    // Bestsellers
    prisma.laptop.findMany({
      where: { isBestseller: true, status: "AVAILABLE" },
      include: { images: { orderBy: { displayOrder: "asc" }, take: 2 } },
      take: 4,
    }),

    // Per-brand section: Apple / MacBooks (with sold-out at the end)
    prisma.laptop.findMany({
      where: { brandName: "Apple" },
      include: { images: { orderBy: { displayOrder: "asc" }, take: 2 } },
      orderBy: [{ inStock: "desc" }, { sellingPricePaise: "asc" }],
      take: 4,
    }),

    // Gaming Laptops (Asus ROG, Lenovo Legion, Nvidia graphics)
    prisma.laptop.findMany({
      where: {
        OR: [
          { brandName: "Asus" },
          { modelName: { contains: "Legion" } },
          { modelName: { contains: "Zephyrus" } },
          { title: { contains: "Gaming" } },
          { gpu: { contains: "Nvidia" } },
        ],
      },
      include: { images: { orderBy: { displayOrder: "asc" }, take: 2 } },
      orderBy: [{ inStock: "desc" }, { viewsCount: "desc" }],
      take: 4,
    }),

    // Fair Transparency Comparison Rows
    prisma.comparisonRow.findMany({
      orderBy: { displayOrder: "asc" },
    }),

    // Service Areas for Pincode / Delivery section
    prisma.serviceArea.findMany({
      where: { active: true },
      orderBy: { city: "asc" },
    }),

    // Site Operational Counters
    prisma.siteCounter.findMany({
      orderBy: { displayOrder: "asc" },
    }),

    // Approved Reviews
    prisma.review.findMany({
      where: { status: "APPROVED" },
      orderBy: { createdAt: "desc" },
      take: 6,
    }),

    // FAQs
    prisma.faq.findMany({
      where: { active: true },
      orderBy: { displayOrder: "asc" },
      take: 6,
    }),

    // Latest Blogs
    prisma.blog.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      take: 3,
    }),
  ]);

  return (
    <div className="flex flex-col w-full max-w-full overflow-x-hidden">
      {/* 1. Hero Banner Slider */}
      <HeroSlider />

      {/* 2. 4-item Trust Strip */}
      <TrustStrip />

      {/* 3. Main Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-12 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Certified Inventory
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
              Popular Refurbished Laptops
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Top business models thoroughly inspected with fresh OS and GST billing.
            </p>
          </div>

          <div className="mt-4 sm:mt-0 flex items-center gap-2">
            <Link
              href="/laptops"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-colors shadow-sm"
            >
              <span>Explore All Models</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="w-full overflow-x-auto sm:overflow-visible flex sm:grid gap-3 sm:gap-6 pb-4 sm:pb-0 snap-x snap-mandatory scrollbar-none sm:grid-cols-2 lg:grid-cols-4 touch-carousel">
          {allLaptops.map((laptop) => (
            <div
              key={laptop.id}
              className="w-[calc(50%-6px)] min-w-[calc(50%-6px)] max-w-[calc(50%-6px)] shrink-0 snap-start sm:w-auto sm:min-w-0 sm:max-w-none sm:shrink flex flex-col"
            >
              <LaptopCard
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
            </div>
          ))}
        </div>
      </section>

      {/* 4. Exclusive Deals Carousel / Grid */}
      {exclusiveDeals.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-12">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-accent/20 text-accent flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                  Exclusive Deals
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Limited inventory discounts with maximum savings vs original retail price.
                </p>
              </div>
            </div>

            <Link
              href="/laptops?filter=deals"
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
            >
              <span>View Deals</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="w-full overflow-x-auto sm:overflow-visible flex sm:grid gap-3 sm:gap-6 pb-4 sm:pb-0 snap-x snap-mandatory scrollbar-none sm:grid-cols-2 lg:grid-cols-4 touch-carousel">
            {exclusiveDeals.map((laptop) => (
              <div
                key={laptop.id}
                className="w-[calc(50%-6px)] min-w-[calc(50%-6px)] max-w-[calc(50%-6px)] shrink-0 snap-start sm:w-auto sm:min-w-0 sm:max-w-none sm:shrink flex flex-col"
              >
                <LaptopCard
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
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. Bestsellers Carousel / Grid */}
      {bestsellers.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-12">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                  Customer Bestsellers
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Most ordered ThinkPad, Latitude and EliteBook models by Indian students & coders.
                </p>
              </div>
            </div>

            <Link
              href="/laptops?filter=bestsellers"
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
            >
              <span>View Bestsellers</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="w-full overflow-x-auto sm:overflow-visible flex sm:grid gap-3 sm:gap-6 pb-4 sm:pb-0 snap-x snap-mandatory scrollbar-none sm:grid-cols-2 lg:grid-cols-4 touch-carousel">
            {bestsellers.map((laptop) => (
              <div
                key={laptop.id}
                className="w-[calc(50%-6px)] min-w-[calc(50%-6px)] max-w-[calc(50%-6px)] shrink-0 snap-start sm:w-auto sm:min-w-0 sm:max-w-none sm:shrink flex flex-col"
              >
                <LaptopCard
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
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. "Best deals on a budget" price-band banner tiles */}
      <BudgetTiles />

      {/* 7. Per-brand sections (e.g. Apple MacBooks) with sold-out items shown at the end */}
      {appleLaptops.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                Premium Apple Ecosystem
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
                Certified Pre-Owned Apple MacBooks
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                MacBook Air M1 and MacBook Pro with tested Retina displays, genuine MagSafe / USB-C chargers, and 6 months warranty.
              </p>
            </div>

            <Link
              href="/brand/apple"
              className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
            >
              <span>All Apple MacBooks</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="w-full overflow-x-auto sm:overflow-visible flex sm:grid gap-3 sm:gap-6 pb-4 sm:pb-0 snap-x snap-mandatory scrollbar-none sm:grid-cols-2 lg:grid-cols-4 touch-carousel">
            {appleLaptops.map((laptop) => (
              <div
                key={laptop.id}
                className="w-[calc(50%-6px)] min-w-[calc(50%-6px)] max-w-[calc(50%-6px)] shrink-0 snap-start sm:w-auto sm:min-w-0 sm:max-w-none sm:shrink flex flex-col"
              >
                <LaptopCard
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
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. Dedicated Gaming Laptops Section */}
      <GamingSection laptops={gamingLaptops} />

      {/* 9. Bento-style "Why choose Neoatom Biztech Solutions" stats block */}
      <BentoStats />

      {/* 10. Pan-India Delivery Coverage & Instant PIN Code Checker */}
      <DeliveryCoverageSection serviceAreas={serviceAreas} siteCounters={siteCounters} />

      {/* 11. Fair Transparency Comparison Matrix (Neoatom vs Others) */}
      <CompareSection comparisonRows={comparisonRows} />

      {/* 12. "Watch before you buy" video section */}
      <WatchVideo />

      {/* 13. Customer reviews carousel */}
      <ReviewsCarousel reviews={reviews} />

      {/* 14. FAQ accordion */}
      <FaqAccordion faqs={faqs} />

      {/* 15. Latest blogs */}
      <LatestBlogs blogs={blogs} />
    </div>
  );
}
