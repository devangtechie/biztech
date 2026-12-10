import React from "react";
import Link from "next/link";
import { ArrowRight, Tag, Sparkles } from "lucide-react";

export function BudgetTiles() {
  const bands = [
    { label: "Under ₹20,000", slug: "under-20000", tag: "Student Pick", color: "from-blue-600 to-indigo-700", bgLight: "bg-blue-50 dark:bg-blue-950/30" },
    { label: "Under ₹25,000", slug: "under-25000", tag: "Most Popular", color: "from-emerald-600 to-teal-700", bgLight: "bg-emerald-50 dark:bg-emerald-950/30" },
    { label: "Under ₹30,000", slug: "under-30000", tag: "Best Value", color: "from-purple-600 to-pink-700", bgLight: "bg-purple-50 dark:bg-purple-950/30" },
    { label: "Under ₹35,000", slug: "under-35000", tag: "Dev Favorite", color: "from-amber-600 to-orange-700", bgLight: "bg-amber-50 dark:bg-amber-950/30" },
    { label: "Under ₹40,000", slug: "under-40000", tag: "11th Gen Power", color: "from-cyan-600 to-blue-700", bgLight: "bg-cyan-50 dark:bg-cyan-950/30" },
    { label: "Under ₹50,000", slug: "under-50000", tag: "Pro & MacBooks", color: "from-rose-600 to-red-700", bgLight: "bg-rose-50 dark:bg-rose-950/30" },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Curated Price Ranges
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
            Best Deals on a Budget
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Find the right refurbished laptop within your exact budget in 1-click.
          </p>
        </div>

        <Link
          href="/laptops"
          className="mt-4 sm:mt-0 inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
        >
          <span>View All 10 Price Bands</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {bands.map((band) => (
          <Link
            key={band.slug}
            href={`/price/${band.slug}`}
            className="group relative p-4 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-card hover:border-primary transition-all duration-200 flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-primary/10 dark:bg-primary/20 text-primary">
                {band.tag}
              </span>
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white mt-3 group-hover:text-primary transition-colors">
                {band.label}
              </h3>
            </div>

            <div className="mt-4 flex items-center justify-between text-xs text-slate-400 group-hover:text-primary font-semibold">
              <span>Explore</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
