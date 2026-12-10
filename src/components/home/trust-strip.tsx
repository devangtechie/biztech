import React from "react";
import { ShieldCheck, Lock, RotateCcw, Headphones } from "lucide-react";

export function TrustStrip() {
  const trustItems = [
    {
      title: "Trusted Refurbisher",
      desc: "Multi-point diagnostic checklist & sanitization",
      icon: ShieldCheck,
      color: "text-emerald-500",
      bg: "bg-emerald-50 dark:bg-emerald-950/40",
    },
    {
      title: "100% Secure Payment",
      desc: "Razorpay encrypted UPI, Cards & COD available",
      icon: Lock,
      color: "text-primary",
      bg: "bg-blue-50 dark:bg-blue-950/40",
    },
    {
      title: "Easy 7-Day Replacement",
      desc: "Hassle-free replacement or full return policy",
      icon: RotateCcw,
      color: "text-amber-500",
      bg: "bg-amber-50 dark:bg-amber-950/40",
    },
    {
      title: "Dedicated Support",
      desc: "Nehru Place team: Mon-Sat 10 AM to 6 PM IST",
      icon: Headphones,
      color: "text-purple-500",
      bg: "bg-purple-50 dark:bg-purple-950/40",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {trustItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-3.5 hover:border-primary/40 transition-colors"
            >
              <div className={`w-11 h-11 rounded-xl ${item.bg} ${item.color} flex items-center justify-center shrink-0`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                  {item.title}
                </h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
