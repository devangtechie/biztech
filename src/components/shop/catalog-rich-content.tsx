"use client";

import React, { useState } from "react";
import { ChevronDown, ShieldCheck, Cpu, BatteryCharging, CheckCircle2, Award, Zap } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

export function AccordionFaq({
  title = "Frequently Asked Questions",
  faqs,
}: {
  title?: string;
  faqs: FaqItem[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white text-center mb-8">
        {title}
      </h3>
      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-[#0E1A33] overflow-hidden transition-all shadow-sm"
            >
              <button
                type="button"
                onClick={() => toggle(idx)}
                className="w-full py-4 px-5 text-left flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-slate-900 dark:text-white hover:text-primary transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                    isOpen ? "rotate-180 text-primary" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/60">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// 1. MacBook Rich Content
export function MacbookRichContent() {
  const macbookFaqs: FaqItem[] = [
    {
      q: "Is buying a refurbished MacBook in India safe?",
      a: "Yes. Every MacBook at Neoatom Biztech Solutions undergoes an intensive Apple hardware diagnostic check, screen brightness and dead pixel inspection, battery cycle count audit (85%+ health maintained), and full keyboard/trackpad functional testing. We include a 7-day replacement guarantee and up to 12 months service warranty.",
    },
    {
      q: "What is the difference between a refurbished and a used MacBook?",
      a: "A regular second-hand MacBook is sold as-is with dust, degraded battery, and no legal guarantee. A certified refurbished MacBook from Neoatom Biztech Solutions is chemically cleaned, internally checked, verified for genuine Apple OEM parts, wiped completely, and backed by a GST tax invoice and warranty.",
    },
    {
      q: "Do refurbished MacBook Pro laptops come with warranty?",
      a: "Yes, all refurbished MacBook models include our standard 6-month warranty covering motherboard, display, and internal components, with an optional 12-month extension at checkout.",
    },
    {
      q: "Which is better for my needs: MacBook Pro or MacBook Air?",
      a: "If your work focuses on office tasks, web development, coding, and remote presentations, the lightweight MacBook Air (Intel Core i5 or Apple M1) offers unmatched battery life and portability. If you handle 4K video rendering, heavy audio production, or Xcode compilation, the MacBook Pro with active cooling fans and Retina Touch Bar provides sustained peak performance.",
    },
  ];

  return (
    <div className="space-y-12">
      {/* 4 Feature Pillars */}
      <div>
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white text-center mb-6">
          Why Buy a Refurbished Apple MacBook from Neoatom Biztech Solutions?
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-500 flex items-center justify-center mb-3">
              <Award className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">Genuine Retina Display</h4>
            <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              TrueTone verified, zero dead pixels, and immaculate edge-to-edge clarity for design and video pros.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mb-3">
              <BatteryCharging className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">85%+ Battery Health</h4>
            <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Low cycle count verified through Apple system diagnostics for reliable all-day battery endurance.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">7-Day Replacement</h4>
            <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Test your MacBook at home for a full 7 days. If anything fails to meet expectations, exchange or return hassle-free.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-3">
              <Zap className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">OEM MagSafe / Type-C</h4>
            <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Every MacBook is paired with an authentic high-speed power adapter tested for thermal and surge safety.
            </p>
          </div>
        </div>
      </div>

      {/* Accordion FAQs */}
      <AccordionFaq title="Frequently Asked Questions about Refurbished MacBooks" faqs={macbookFaqs} />
    </div>
  );
}

// 2. Gaming Laptops Rich Content
export function GamingRichContent() {
  const gamingFaqs: FaqItem[] = [
    {
      q: "Are refurbished gaming laptops reliable for heavy modern titles?",
      a: "Yes. Every gaming laptop at Neoatom Biztech Solutions undergoes a continuous 60-minute FurMark stress test to verify sustained FPS stability, GPU VRAM integrity, and thermal throttling limits under heavy 100% graphics compute.",
    },
    {
      q: "What is the difference between a second-hand OLX gaming laptop and a refurbished one?",
      a: "Most second-hand gaming laptops sold privately have clogged heatsinks, hardened thermal paste, and degraded thermal pads that cause sudden thermal throttling and FPS drops. We open, ultrasonic-clean, and repaste every GPU with high-grade thermal compound before certification.",
    },
    {
      q: "Do refurbished gaming laptops come with their original high-wattage charger?",
      a: "Yes. Gaming laptops require 135W to 240W high-output power adapters for full GPU turbo boost. We ensure each machine is shipped with its exact OEM adapter, not an underpowered generic replacement.",
    },
    {
      q: "Can I upgrade the RAM and SSD on these refurbished gaming laptops?",
      a: "Most models (Asus TUF, Lenovo Legion, HP Pavilion/Omen, Dell G-Series) feature dual SO-DIMM slots and M.2 NVMe expansion slots. You can customize them directly during checkout up to 32GB RAM and 1TB SSD.",
    },
  ];

  return (
    <div className="space-y-12">
      {/* 4 Feature Pillars */}
      <div>
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white text-center mb-6">
          Gaming Laptop Refurbishing Benchmark Standards
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">FurMark 60-Min GPU Stress</h4>
            <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Zero artifacting and rock-solid frame rates verified on Nvidia GeForce RTX and GTX GPUs.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">Thermal Repasting</h4>
            <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Dual cooling fans cleaned and high-conductivity thermal paste applied to keep core temperatures well below throttle thresholds.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">120Hz/144Hz Panel Check</h4>
            <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              High refresh rate displays tested for buttery smooth responsiveness with zero ghosting or backlight bleed.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">OEM High-Wattage Bricks</h4>
            <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Equipped with manufacturer OEM chargers supplying peak wattage needed for sustained GPU boost clocks.
            </p>
          </div>
        </div>
      </div>

      {/* Accordion FAQs */}
      <AccordionFaq title="Frequently Asked Questions about Refurbished Gaming Laptops" faqs={gamingFaqs} />
    </div>
  );
}

// 3. Price Band Rich Content (Under ₹25,000, Under ₹30,000, etc.)
export function PriceBandRichContent({
  priceLabel,
  priceNumber,
}: {
  priceLabel: string;
  priceNumber: number;
}) {
  const priceBandFaqs: FaqItem[] = [
    {
      q: `Which are the best refurbished laptop models available ${priceLabel}?`,
      a: `In the ${priceLabel} budget segment, the top-rated models are corporate workhorses like the Lenovo ThinkPad T480/T490, Dell Latitude 5400/7490, and HP EliteBook 830/840 G6. These laptops feature magnesium-alloy durable chassis, fast NVMe SSD storage, and quad-core Intel Core i5 or AMD Ryzen 5 processors.`,
    },
    {
      q: `Can laptops ${priceLabel} run Windows 11 and handle modern office and coding work?`,
      a: `Yes! Every laptop sold in this category comes with a minimum of 8GB to 16GB RAM and high-speed NVMe SSD storage. They easily run Windows 11 Pro, Google Chrome with dozens of tabs, Microsoft Office 365, Zoom/Teams conferences, and development environments like VS Code and Python.`,
    },
    {
      q: `Do budget laptops ${priceLabel} include warranty and genuine chargers?`,
      a: `Yes. Every refurbished laptop from Neoatom Biztech Solutions includes an authentic original charger, 7-day replacement guarantee, and standard 6 to 12 months service warranty backed directly by our Nehru Place technical center.`,
    },
    {
      q: `Is Cash on Delivery (COD) available for laptops ${priceLabel}?`,
      a: `Yes, Cash on Delivery is available across 19,000+ PIN codes in India. You can also pay via UPI, NetBanking, or Credit Card to enjoy an instant ₹500 discount with coupon code NEO500.`,
    },
  ];

  return (
    <div className="space-y-12">
      {/* 4 Feature Pillars */}
      <div>
        <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white text-center mb-6">
          Why Choose Certified Refurbished Laptops {priceLabel}?
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-xs">
          <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">Save Up to 70% vs New</h4>
            <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Get an enterprise business laptop that originally cost ₹80,000+ at just a fraction of the cost.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">40-Point Diagnostic Check</h4>
            <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Hardware tests for motherboard health, SSD read/write speeds, battery life, display, and keyboard.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">Fast NVMe SSD & RAM</h4>
            <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Never wait on slow hard drives. All machines boot in under 12 seconds with snappy application loading.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
            <h4 className="font-bold text-slate-900 dark:text-white text-sm">7-Day Easy Replacement</h4>
            <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Enjoy peace of mind with our no-hassle retail replacement policy if you encounter any hardware issue.
            </p>
          </div>
        </div>
      </div>

      {/* Accordion FAQs */}
      <AccordionFaq title={`Frequently Asked Questions: Laptops ${priceLabel}`} faqs={priceBandFaqs} />
    </div>
  );
}
