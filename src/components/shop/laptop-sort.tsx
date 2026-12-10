"use client";

import React from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { ArrowUpDown } from "lucide-react";

export function LaptopSort({
  currentSort = "relevance",
  basePath,
}: {
  currentSort?: string;
  basePath?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", e.target.value);
    const target = basePath || pathname || "/laptops";
    router.push(`${target}?${params.toString()}`);
  };

  return (
    <div className="flex items-center gap-2">
      <span className="text-xs text-slate-400 font-medium hidden sm:inline">Sort By:</span>
      <div className="relative inline-flex items-center">
        <select
          value={currentSort}
          onChange={handleSortChange}
          aria-label="Sort laptops"
          className="bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer shadow-sm"
        >
          <option value="relevance">Popularity / Relevance</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="rating">Highest Customer Rating</option>
          <option value="discount">Biggest Discount %</option>
          <option value="newest">Newest Stock</option>
        </select>
      </div>
    </div>
  );
}
