"use client";

import React, { useState } from "react";
import { Truck, MapPin, Search, ShieldCheck, CheckCircle2 } from "lucide-react";

export function ServiceCoverageClient({
  serviceAreas,
  siteCounters,
}: {
  serviceAreas: any[];
  siteCounters: any[];
}) {
  const [pincode, setPincode] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const checkPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = pincode.trim();
    if (!/^[1-9][0-9]{5}$/.test(clean)) {
      setResult("❌ Please enter a valid 6-digit Indian PIN code.");
      return;
    }

    if (clean.startsWith("11") || clean.startsWith("20") || clean.startsWith("12")) {
      setResult("⚡ Delhi NCR Express: Delivered within 1-2 business days. Same-day delivery available for orders placed before 1:00 PM IST.");
    } else if (clean.startsWith("40") || clean.startsWith("56") || clean.startsWith("50") || clean.startsWith("60") || clean.startsWith("41")) {
      setResult("✅ Metro Express: Estimated delivery within 2-4 business days via insured express air courier.");
    } else {
      setResult("✅ Standard Pan-India Delivery: Estimated delivery within 4-7 business days with multi-layer bubble wrap.");
    }
  };

  return (
    <div>
      {/* Heading */}
      <div className="max-w-3xl mb-10">
        <span className="text-xs font-bold uppercase tracking-wider text-primary">
          Pan-India Logistics
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white mt-1 tracking-tight">
          Pan-India Delivery & Pin Code Checker
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          We ship certified refurbished laptops across 19,000+ pin codes in India with insured, shockproof multi-layer courier packaging. Check your delivery timeline below.
        </p>
      </div>

      {/* Pincode Search Card */}
      <div className="p-8 rounded-3xl bg-slate-900 text-white mb-12 shadow-xl border border-slate-800 max-w-2xl">
        <h3 className="font-bold text-base flex items-center gap-2">
          <Truck className="w-5 h-5 text-primary" />
          <span>Check Your PIN Code Serviceability</span>
        </h3>
        <p className="text-xs text-slate-400 mt-1">
          Enter your 6-digit postal code to calculate expected delivery days.
        </p>

        <form onSubmit={checkPincode} className="mt-4 flex gap-2">
          <input
            type="text"
            required
            pattern="[1-9][0-9]{5}"
            placeholder="e.g. 560001, 110019, 400001"
            value={pincode}
            onChange={(e) => setPincode(e.target.value)}
            className="flex-1 px-4 py-2.5 rounded-2xl bg-slate-950 border border-slate-700 text-white text-xs focus:outline-none focus:ring-2 focus:ring-primary font-mono"
          />
          <button
            type="submit"
            className="px-6 py-2.5 rounded-2xl bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-colors"
          >
            Check Timeline
          </button>
        </form>

        {result && (
          <div className="mt-4 p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs text-slate-200">
            {result}
          </div>
        )}
      </div>

      {/* Live Operational Counters */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
        {siteCounters.map((sc) => (
          <div
            key={sc.id}
            className="p-6 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm text-center"
          >
            <p className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white font-mono">
              {sc.prefix}{sc.value}{sc.suffix}
            </p>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
              {sc.label}
            </p>
          </div>
        ))}
      </div>

      {/* City Table */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
        <h3 className="text-lg font-black text-slate-900 dark:text-white mb-6">
          Major Indian Cities & Estimated Delivery Timelines
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {serviceAreas.map((sa) => (
            <div
              key={sa.id}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800 flex items-center justify-between"
            >
              <div>
                <p className="font-bold text-slate-900 dark:text-white">{sa.city}</p>
                <p className="text-[11px] text-slate-400">{sa.state}</p>
              </div>
              <span className="text-[11px] font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-md">
                {sa.estimatedDays}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
