"use client";

import React, { useState } from "react";
import { Truck, Search, CheckCircle2, ShieldCheck, Clock } from "lucide-react";

export function CompactPincodeCheck({
  className = "",
}: {
  className?: string;
}) {
  const [pincode, setPincode] = useState("");
  const [result, setResult] = useState<string | null>(null);

  const checkPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = pincode.trim();
    if (!/^[1-9][0-9]{5}$/.test(clean)) {
      setResult("Please enter a valid 6-digit PIN code.");
      return;
    }

    if (clean.startsWith("11") || clean.startsWith("20") || clean.startsWith("12")) {
      setResult("⚡ Delhi NCR Express: Delivered in 1–2 Business Days. Same-day dispatch from Nehru Place.");
    } else if (
      clean.startsWith("40") ||
      clean.startsWith("56") ||
      clean.startsWith("50") ||
      clean.startsWith("60") ||
      clean.startsWith("41")
    ) {
      setResult("✅ Metro Express: Delivered in 2–4 Business Days via insured air courier.");
    } else {
      setResult("✅ Standard Pan-India: Delivered in 4–7 Business Days with shockproof packaging.");
    }
  };

  return (
    <div
      className={`rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 p-3.5 sm:p-4 shadow-sm ${className}`}
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <Truck className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span>Check Delivery Timeline</span>
              <span className="hidden sm:inline-block text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
                Free Pan-India Delivery
              </span>
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Enter your postal PIN code to see estimated courier speed.
            </p>
          </div>
        </div>

        {/* Input Form */}
        <form onSubmit={checkPincode} className="flex items-center gap-1.5 w-full md:w-auto">
          <div className="relative flex-1 md:w-48">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              pattern="[1-9][0-9]{5}"
              maxLength={6}
              placeholder="Enter PIN (e.g. 110019)"
              value={pincode}
              onChange={(e) => setPincode(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary font-mono"
            />
          </div>
          <button
            type="submit"
            className="px-3.5 py-1.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-colors shrink-0"
          >
            Check
          </button>
        </form>
      </div>

      {result && (
        <div className="mt-2.5 pt-2.5 border-t border-slate-100 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2 animate-fadeIn">
          <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
          <span>{result}</span>
        </div>
      )}
    </div>
  );
}
