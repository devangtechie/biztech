import React from "react";
import Link from "next/link";
import { AlertTriangle, Clock, ArrowLeft } from "lucide-react";
import { tokens } from "@/styles/tokens";

interface PolicyLayoutProps {
  title: string;
  lastUpdated?: string;
  children: React.ReactNode;
}

export function PolicyLayout({
  title,
  lastUpdated = "November 2026",
  children,
}: PolicyLayoutProps) {
  const policyNav = [
    { label: "Delivery Information", href: "/policies/delivery-information" },
    { label: "Shipping & Delivery Policy", href: "/policies/shipping-and-delivery" },
    { label: "Refund & Return Policy", href: "/policies/return-and-refund" },
    { label: "Warranty Policy", href: "/policies/warranty" },
    { label: "Terms of Service", href: "/policies/terms-and-conditions" },
    { label: "Privacy Policy", href: "/policies/privacy" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Lawyer Review Required Notice Banner */}
      <div className="mb-8 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center gap-3 text-xs text-amber-800 dark:text-amber-300">
        <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
        <div>
          <span className="font-bold uppercase tracking-wider">[DRAFT: LAWYER REVIEW REQUIRED]</span> — This policy draft reflects Neoatom Biztech Solutions&apos; verified commercial operating terms (7-day replacement/refund, 3–12 months hardware warranty, pan-India delivery). Formal review by qualified Indian legal counsel is recommended before enterprise audits.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Policy Navigation Sidebar (4 Cols) */}
        <aside className="lg:col-span-4">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm sticky top-24 space-y-3">
            <h4 className="font-black text-xs uppercase tracking-wider text-slate-400 mb-2">
              Legal & Customer Policies
            </h4>
            <nav className="space-y-1.5 text-xs">
              {policyNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block px-3 py-2 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary transition-colors font-medium"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400">
              Need assistance? WhatsApp us at <strong className="text-slate-700 dark:text-slate-200">{tokens.brand.phone}</strong>.
            </div>
          </div>
        </aside>

        {/* Policy Document Content (8 Cols) */}
        <main className="lg:col-span-8 bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-10 shadow-sm">
          <div className="border-b border-slate-100 dark:border-slate-800 pb-6 mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Official Legal Draft
            </span>
            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white mt-1">
              {title}
            </h1>
            <p className="text-xs text-slate-400 mt-2 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>Last Updated: {lastUpdated} • Neoatom Biztech Solutions Private Limited</span>
            </p>
          </div>

          <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 text-xs sm:text-sm leading-relaxed space-y-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
