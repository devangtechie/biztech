import React from "react";
import { SupportFormClient } from "./support-form-client";
import { tokens } from "@/styles/tokens";
import { ShieldCheck, Wrench, RotateCcw, Clock, Phone, Mail, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Support, Warranty & Repair Services | Neoatom Biztech",
  description: "Raise a warranty service ticket, learn about our 7-day replacement window, or enquire about RAM & SSD upgrades for your refurbished laptop.",
};

export default function SupportPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-3xl mb-12">
        <span className="text-xs font-bold uppercase tracking-wider text-primary">
          Hardware Warranty & Technical Help
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white mt-1 tracking-tight">
          Support, Warranty & Upgrades
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Need help troubleshooting an issue, claiming service warranty, or adding more RAM/SSD to your machine? Our technical engineers in Nehru Place are ready to assist.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Warranty terms summary (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white shadow-xl border border-slate-800 space-y-4 text-xs">
            <h3 className="text-base font-black flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>Neoatom Warranty Policy Highlights</span>
            </h3>

            <ul className="space-y-3 text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Coverage:</strong> 3 to 12 months comprehensive hardware service warranty covering motherboard, RAM, SSD, processor, and non-damaged display panels.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Exclusions:</strong> Physical/liquid drops, cracked screens after delivery, unauthorized third-party tampering, and software/OS viruses.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>7-Day Replacement:</strong> Valid if notified within 7 days of delivery with original packaging and invoice.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong>Working Hours:</strong> Mon-Sat 10:00 AM – 6:00 PM IST.</span>
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm text-xs space-y-3">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">
              Upgrade Services Available
            </h4>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              Bought a laptop and need 16GB or 32GB RAM, or upgrading from 256GB to 1TB NVMe SSD? Contact our support team with your order number. We provide genuine parts with installation assistance.
            </p>
          </div>
        </div>

        {/* Right Column: Support Ticket Form (7 Cols) */}
        <div className="lg:col-span-7">
          <SupportFormClient />
        </div>
      </div>
    </div>
  );
}
