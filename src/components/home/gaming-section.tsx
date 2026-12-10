import React from "react";
import Link from "next/link";
import { LaptopCard } from "@/components/laptop-card";
import { ArrowRight, Cpu } from "lucide-react";

export function GamingSection({ laptops }: { laptops: any[] }) {
  if (!laptops || laptops.length === 0) return null;

  return (
    <section id="gaming" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-16 scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-2">
            <Cpu className="w-3.5 h-3.5" /> High-Performance & Creator
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Refurbished Gaming & Workstation Laptops
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Equipped with dedicated Nvidia GeForce graphics, 120Hz–144Hz displays, and dual-fan serviced thermals for intense coding, rendering, and gaming.
          </p>
        </div>

        <div className="mt-4 sm:mt-0 flex items-center gap-2">
          <Link
            href="/gaming"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-bold transition-colors shadow-sm"
          >
            <span>Explore All Gaming ({laptops.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      <div className="w-full overflow-x-auto sm:overflow-visible flex sm:grid gap-3 sm:gap-6 pb-4 sm:pb-0 snap-x snap-mandatory scrollbar-none sm:grid-cols-2 lg:grid-cols-4 touch-carousel">
        {laptops.map((laptop) => (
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
              imageUrl={laptop.images?.[0]?.url}
              secondaryImageUrl={laptop.images?.[1]?.url}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
