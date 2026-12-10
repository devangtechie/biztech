"use client";

import React, { useState } from "react";
import { Play, X, ShieldCheck, Check, Sparkles } from "lucide-react";

export function WatchVideo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-16">
      <div className="relative rounded-3xl bg-slate-900 overflow-hidden shadow-2xl border border-slate-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Left Text Explanation */}
          <div className="lg:col-span-5 p-8 sm:p-12 text-white">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Watch Before You Buy
            </span>

            <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-snug">
              See How We Test, Clean & Pack Every Refurbished Laptop
            </h2>

            <p className="mt-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
              Wondering what actually happens before a refurbished laptop is dispatched from our Nehru Place facility? Watch our 90-second process walkthrough covering motherboard diagnostic benchmarks, keyboard actuation, thermal renewal, and tamper-proof packaging.
            </p>

            <ul className="mt-6 space-y-2.5 text-xs text-slate-200">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Multi-point hardware stress and thermal paste renewal</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Original power adapter load testing & battery diagnostics</span>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Shock-proof triple-layer courier parcel packaging</span>
              </li>
            </ul>

            <button
              onClick={() => setIsOpen(true)}
              className="mt-8 inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary hover:bg-primary-hover text-white font-bold text-xs shadow-lg transition-transform hover:scale-105"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Watch Video Walkthrough (1:30 min)</span>
            </button>
          </div>

          {/* Right Video Thumbnail / Trigger */}
          <div className="lg:col-span-7 relative h-72 sm:h-96 lg:h-[420px] bg-slate-950 overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=1000&auto=format&fit=crop&q=80"
              alt="Laptop Testing Facility Nehru Place"
              className="w-full h-full object-cover opacity-75 group-hover:opacity-90 group-hover:scale-105 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[1px] flex items-center justify-center">
              <button
                onClick={() => setIsOpen(true)}
                aria-label="Play process walkthrough video"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/90 text-white flex items-center justify-center shadow-2xl transition-transform group-hover:scale-110"
              >
                <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-white translate-x-0.5" />
              </button>
            </div>
            <div className="absolute bottom-4 left-4 bg-slate-900/90 text-white text-[11px] font-bold px-3 py-1 rounded-md backdrop-blur-sm">
              Neoatom Testing Protocol • Nehru Place, New Delhi
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-black rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close video"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-900/80 text-white hover:bg-white hover:text-black flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-video w-full flex flex-col items-center justify-center p-8 text-center text-white bg-slate-950">
              <Play className="w-16 h-16 text-primary mb-4 animate-pulse" />
              <h3 className="text-xl font-bold">Neoatom Refurbishment & Testing Video</h3>
              <p className="text-xs text-slate-400 mt-2 max-w-md">
                In this video demo, our technical team demonstrates our inspection benches, diagnostic tests, and packaging protocol at B24 Deepali Building, Nehru Place.
              </p>
              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-5 py-2 rounded-full bg-primary text-white text-xs font-bold"
                >
                  Close Video
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
