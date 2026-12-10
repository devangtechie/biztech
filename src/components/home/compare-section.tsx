import React from "react";
import Link from "next/link";
import { Check, X, Scale, ArrowRight } from "lucide-react";

export function CompareSection({ comparisonRows = [] }: { comparisonRows?: any[] }) {
  if (!comparisonRows || comparisonRows.length === 0) return null;

  return (
    <section id="compare" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-16 scroll-mt-24">
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-2">
          <Scale className="w-3.5 h-3.5" /> Fair Transparency Matrix
        </span>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white">
          Neoatom Biztech Solutions vs Other Sellers
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Buying refurbished tech requires complete honesty. Here is how our certified standards compare against typical online classifieds and generic resellers.
        </p>
      </div>

      <div className="rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden max-w-5xl mx-auto">
        {/* Table Header */}
        <div className="grid grid-cols-12 p-4 sm:p-5 bg-slate-50 dark:bg-[#07090F] border-b border-slate-200 dark:border-slate-800 font-bold text-xs sm:text-sm">
          <div className="col-span-4 sm:col-span-5 text-slate-500 dark:text-slate-400">
            Service Feature
          </div>
          <div className="col-span-4 sm:col-span-4 text-primary font-black">
            Neoatom Biztech Solutions
          </div>
          <div className="col-span-4 sm:col-span-3 text-slate-400">
            Other Generic Sellers
          </div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-slate-100 dark:divide-slate-800/80 text-xs">
          {comparisonRows.map((row) => (
            <div key={row.id} className="grid grid-cols-12 p-4 sm:p-5 items-center gap-2">
              <div className="col-span-4 sm:col-span-5 font-bold text-slate-900 dark:text-white">
                {row.featureName}
              </div>

              <div className="col-span-4 sm:col-span-4 text-slate-800 dark:text-slate-200 font-semibold flex items-start gap-1.5">
                <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>{row.neoatomValue}</span>
              </div>

              <div className="col-span-4 sm:col-span-3 text-slate-400 flex items-start gap-1.5">
                <X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                <span>{row.othersValue}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 text-center">
        <Link
          href="/laptops"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary-hover text-white font-bold text-xs shadow-md transition-colors"
        >
          <span>Explore Certified Laptops</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
