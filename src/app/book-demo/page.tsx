import React from "react";
import { prisma } from "@/lib/prisma";
import { BookDemoForm } from "./book-demo-form";
import { Video, Sparkles, ShieldCheck, Check, Clock, Laptop } from "lucide-react";

export const metadata = {
  title: "Book Live Video Demo | Inspect Refurbished Laptops Live on Camera",
  description: "Schedule a private 1-on-1 video call with our Nehru Place technician to inspect the actual laptop, screen brightness, ports, and battery health before buying.",
};

export default async function BookDemoPage() {
  const availableLaptops = await prisma.laptop.findMany({
    where: { status: "AVAILABLE" },
    select: { id: true, title: true, modelName: true, brandName: true, sellingPricePaise: true },
    orderBy: { viewsCount: "desc" },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-bold mb-3">
          <Sparkles className="w-3.5 h-3.5" /> 1-on-1 Inspection Call
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Book a Live Laptop Video Demo
        </h1>
        <p className="mt-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Never buy refurbished blind. Schedule a free, private 15-minute video call from any browser. Our Nehru Place technician will demonstrate the physical body, screen, keyboard, ports, and battery cycle count on camera.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Form Column (7 Cols) */}
        <div className="lg:col-span-7">
          <BookDemoForm laptops={availableLaptops} />
        </div>

        {/* Right Info Column (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white shadow-xl border border-slate-800">
            <h3 className="text-lg font-black flex items-center gap-2">
              <Video className="w-5 h-5 text-primary" />
              <span>What Happens on the Call?</span>
            </h3>

            <ul className="mt-4 space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Our executive opens the lid and shows screen backlight & color uniformity.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Camera switches to show close-up macro views of USB, HDMI, and Thunderbolt ports.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Live battery report (BatteryInfoView / macOS cycle count) shown on screen.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Full Q&A with our hardware technician regarding RAM & SSD upgrade options.</span>
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm text-xs space-y-3">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">
              Zero App Download Required
            </h4>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              Join instantly through Google Chrome, Apple Safari, Microsoft Edge, or Mozilla Firefox from your smartphone, tablet, or PC. You will receive an SMS, WhatsApp alert, and calendar .ics invite.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
