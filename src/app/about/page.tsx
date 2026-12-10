import React from "react";
import Link from "next/link";
import { ShieldCheck, Award, MapPin, CheckCircle2, ArrowRight, HeartHandshake } from "lucide-react";
import { tokens } from "@/styles/tokens";

export const metadata = {
  title: "About Us | Neoatom Biztech Solutions Nehru Place",
  description: "Learn how Neoatom Biztech Solutions certifies refurbished laptops in Nehru Place, New Delhi. 100% inspected, with up to 12 months warranty.",
};

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero */}
      <div className="max-w-3xl mb-12">
        <span className="text-xs font-bold uppercase tracking-wider text-primary">
          Our Heritage & Mission
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white mt-1 tracking-tight">
          Democratizing Premium Computing Across India
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Founded in the tech hub of Nehru Place, New Delhi, Neoatom Biztech Solutions was born from a simple observation: brand new consumer laptops have become overpriced plastic toys, while battle-tested enterprise machines were out of reach for individual students and coders.
        </p>
      </div>

      {/* Sourcing & Refurbishment Protocol */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white">
            1. Certified Enterprise Sourcing
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
            We exclusively acquire off-lease corporate workstations: Dell Latitude, HP EliteBook, and Lenovo ThinkPad. Built with magnesium alloys and carbon fiber, these machines are built to endure for a decade.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-4">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white">
            2. Multi-Point Thermal Diagnostics
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
            Every motherboard, cooling fan, keyboard switch, and display panel is bench-tested. We apply fresh high-conductivity thermal paste and calibrate battery charging thresholds.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-4">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white">
            3. Retail-Only Direct Customer Trust
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
            We do not sell bulk lots or deal with wholesalers. Every single laptop is inspected for an individual retail buyer and backed by our signed warranty card and official GST invoice.
          </p>
        </div>
      </div>

      {/* Facility Box */}
      <div className="p-8 sm:p-12 rounded-3xl bg-slate-900 text-white shadow-xl border border-slate-800">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-accent">
            Physical Presence & Hub
          </span>
          <h2 className="text-2xl sm:text-3xl font-black mt-2">
            Visit Our Nehru Place Testing Center
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed">
            Unlike faceless drop-shippers, Neoatom Biztech Solutions operates a full-fledged technical facility at {tokens.brand.address.line1}, {tokens.brand.address.area}, {tokens.brand.address.city}. Customers are welcome to visit our showroom, test keyboards, inspect screens, or pick up orders in person.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary-hover text-white font-bold text-xs transition-colors shadow-md"
            >
              <span>Get Directions to Nehru Place</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
