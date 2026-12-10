import React from "react";
import Link from "next/link";
import { Laptop, ArrowRight } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 text-center">
      <div className="max-w-md w-full p-8 rounded-3xl bg-slate-50 dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="w-16 h-16 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center mb-4">
          <Laptop className="w-8 h-8" />
        </div>
        <span className="text-xs font-bold uppercase tracking-widest text-primary font-mono">
          Error 404
        </span>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
          Page or Laptop Not Found
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
          The requested model or page might have been sold or moved. Browse our certified inventory of refurbished laptops below.
        </p>

        <div className="mt-6 flex flex-col gap-2">
          <Link
            href="/laptops"
            className="w-full py-3 rounded-full bg-primary hover:bg-primary-hover text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-1.5"
          >
            <span>Browse All Laptops</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/"
            className="w-full py-2.5 rounded-full border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-bold text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
