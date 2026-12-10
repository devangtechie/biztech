import React from "react";
import Link from "next/link";
import { ShieldCheck, Video, Award, Truck, HeartHandshake, CheckCircle2, ArrowRight, MessageCircle } from "lucide-react";

export function BentoStats() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-16">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-bold uppercase tracking-wider text-primary">
          The Neoatom Difference
        </span>
        <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white mt-1">
          Why Choose Neoatom Biztech Solutions?
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
          Retail-only, transparent refurbished laptops. No corporate middlemen, no bulk selling — directly inspected and certified for you.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {/* Large Feature Card: Live Video Demo */}
        <div className="md:col-span-2 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-xl flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold backdrop-blur-sm">
              <MessageCircle className="w-3.5 h-3.5" />
              100% Video Transparency
            </span>
            <h3 className="text-2xl sm:text-3xl font-black mt-4 leading-snug">
              WhatsApp Video Call Verification Before Dispatch
            </h3>
            <p className="text-xs sm:text-sm text-blue-100 mt-2 max-w-md leading-relaxed">
              We never ask you to trust generic stock photos. When you buy or inquire, our Nehru Place team connects with you on a WhatsApp video call to show you the exact physical unit, screen brightness, ports, and battery health before shipping.
            </p>
          </div>

          <div className="relative z-10 mt-6">
            <a
              href="https://wa.me/918920829542?text=Hello%20Neoatom%20Biztech%2C%20I%20want%20to%20schedule%20a%20WhatsApp%20video%20call%20to%20inspect%20a%20laptop."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-slate-900 font-bold text-xs hover:bg-blue-50 transition-colors shadow-md"
            >
              <span>Connect on WhatsApp Video</span>
              <ArrowRight className="w-3.5 h-3.5 text-primary" />
            </a>
          </div>

          {/* Decorative graphic */}
          <div className="absolute right-0 bottom-0 translate-x-10 translate-y-10 opacity-15 pointer-events-none">
            <Video className="w-64 h-64 text-white" />
          </div>
        </div>

        {/* Metric 1: Laptops Tested */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <p className="text-3xl font-black text-slate-900 dark:text-white">25,000+</p>
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200 mt-1">
              Laptops Stress-Tested
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Every unit undergoes electrical, thermal and keyboard diagnostics before receiving our tamper-evident warranty seal.
            </p>
          </div>
          <span className="text-[10px] text-slate-400 mt-4 font-mono">*Verified milestone</span>
        </div>

        {/* Metric 2: Happy Customers */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-500 flex items-center justify-center mb-4">
              <Award className="w-5 h-5" />
            </div>
            <p className="text-3xl font-black text-slate-900 dark:text-white">4.8 / 5.0</p>
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200 mt-1">
              Average Customer Rating
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Over 18,500+ satisfied individual students, programmers and remote professionals across India.
            </p>
          </div>
          <span className="text-[10px] text-slate-400 mt-4 font-mono">*Independent feedback</span>
        </div>

        {/* Metric 3: Replacement Guarantee */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 flex items-center justify-center mb-4">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <p className="text-3xl font-black text-slate-900 dark:text-white">7 Days</p>
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200 mt-1">
              Zero-Hassle Replacement
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Choose an immediate replacement unit or a full refund if the device arrives damaged, defective, or not as described.
            </p>
          </div>
          <Link href="/policies/return-and-refund" className="text-xs text-primary font-bold hover:underline mt-4 flex items-center gap-1">
            Read Policy <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Large Feature Card 2: Legal GST Bill & Nehru Place Facility */}
        <div className="md:col-span-2 p-6 sm:p-8 rounded-3xl bg-slate-900 text-white shadow-xl flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              100% Legal & Tax Compliant
            </span>
            <h3 className="text-2xl sm:text-3xl font-black mt-4 leading-snug">
              Official GST Invoice with Every Single Order
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-md leading-relaxed">
              We operate from Nehru Place, New Delhi with complete legal registration. Every laptop ships with an official GST Tax Invoice (with 18% tax breakdown) so you can claim tax benefits with 100% confidence.
            </p>
          </div>

          <div className="relative z-10 mt-6 flex items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-white font-bold text-xs transition-colors"
            >
              <span>Visit Our Nehru Place Hub</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Metric 4: Pan India Pin Codes */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
          <div>
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 flex items-center justify-center mb-4">
              <Truck className="w-5 h-5" />
            </div>
            <p className="text-3xl font-black text-slate-900 dark:text-white">19,000+</p>
            <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200 mt-1">
              Pin Codes Served
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
              Pan-India insured express delivery with multi-layer bubble and shockproof security casing.
            </p>
          </div>
          <Link href="/service-coverage" className="text-xs text-primary font-bold hover:underline mt-4 flex items-center gap-1">
            Check Your Pincode <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </section>
  );
}
