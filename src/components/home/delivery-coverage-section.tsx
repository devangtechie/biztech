"use client";

import React, { useState } from "react";
import { Truck, ShieldCheck, MapPin, Search, CheckCircle2, Clock } from "lucide-react";

export function DeliveryCoverageSection({
  serviceAreas = [],
  siteCounters = [],
}: {
  serviceAreas?: any[];
  siteCounters?: any[];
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
      setResult("⚡ Delhi NCR Express: Delivered within 1-2 business days. Same-day dispatch for orders confirmed before 1:00 PM IST from Nehru Place.");
    } else if (
      clean.startsWith("40") ||
      clean.startsWith("56") ||
      clean.startsWith("50") ||
      clean.startsWith("60") ||
      clean.startsWith("41")
    ) {
      setResult("✅ Metro Express (Mumbai, Bengaluru, Hyderabad, Chennai, Pune): Estimated delivery within 2-4 business days via insured express air courier.");
    } else {
      setResult("✅ Pan-India Delivery: Estimated delivery within 4-7 business days with multi-layer bubble suspension and transit insurance.");
    }
  };

  return (
    <section id="delivery" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-16 scroll-mt-24">
      <div className="bg-gradient-to-br from-slate-900 via-[#0E1A33] to-slate-900 text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Heading & Checker */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-3">
              <Truck className="w-3.5 h-3.5" /> Pan-India Logistics
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Pan-India Delivery & PIN Code Checker
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
              We ship certified refurbished laptops across 19,000+ pin codes in India with insured, shockproof multi-layer courier packaging directly from our Nehru Place technical center.
            </p>

            {/* Pincode Search Input */}
            <form onSubmit={checkPincode} className="mt-6 flex flex-col sm:flex-row gap-2 max-w-lg">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  pattern="[1-9][0-9]{5}"
                  placeholder="Enter 6-digit PIN Code (e.g. 110019, 560001)"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-950/90 border border-slate-700 text-white text-xs focus:outline-none focus:ring-2 focus:ring-primary font-mono placeholder:text-slate-500"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-2xl bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-colors shadow-sm shrink-0"
              >
                Check Timeline
              </button>
            </form>

            {result && (
              <div className="mt-4 p-3.5 rounded-2xl bg-slate-950/80 border border-slate-700/80 text-xs text-slate-200 animate-fadeIn max-w-lg">
                {result}
              </div>
            )}

            {/* Trust Highlights */}
            <div className="mt-6 flex flex-wrap items-center gap-4 text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Free Pan-India Delivery
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-primary" /> 100% Transit Insured
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-accent" /> Delhi NCR Same-Day Dispatch
              </span>
            </div>
          </div>

          {/* Right Column: Speed & Tiers */}
          <div className="lg:col-span-5 space-y-3">
            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-white text-sm">Delhi NCR Region</p>
                  <p className="text-[11px] text-slate-400">Delhi, Noida, Gurugram, Faridabad, Ghaziabad</p>
                </div>
                <span className="text-xs font-black text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  1-2 Days
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-white text-sm">Metro Cities</p>
                  <p className="text-[11px] text-slate-400">Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata, Pune</p>
                </div>
                <span className="text-xs font-black text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20">
                  2-4 Days
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-white text-sm">Rest of India</p>
                  <p className="text-[11px] text-slate-400">Tier 2, Tier 3 cities & 19,000+ postal codes</p>
                </div>
                <span className="text-xs font-black text-accent bg-accent/10 px-2.5 py-1 rounded-full border border-accent/20">
                  4-7 Days
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Operational Stats Counter */}
        {siteCounters.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 pt-8 border-t border-slate-800 text-center">
            {siteCounters.map((sc) => (
              <div key={sc.id}>
                <p className="text-2xl sm:text-3xl font-black text-white font-mono">
                  {sc.prefix}{sc.value}{sc.suffix}
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">{sc.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
