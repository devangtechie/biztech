"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { Filter, RotateCcw, ChevronDown, ChevronUp, Check, X } from "lucide-react";

export function LaptopFilters({ basePath }: { basePath?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPath = basePath || pathname || "/laptops";

  // Active query parameters (supporting comma-separated multi-select)
  const currentBrands = searchParams.get("brand") ? searchParams.get("brand")!.split(",") : [];
  const currentTypes = searchParams.get("type") ? searchParams.get("type")!.split(",") : [];
  const currentRams = searchParams.get("ram") ? searchParams.get("ram")!.split(",") : [];
  const currentSsds = searchParams.get("ssd") ? searchParams.get("ssd")!.split(",") : [];
  const currentProcessors = searchParams.get("processor") ? searchParams.get("processor")!.split(",") : [];
  const currentScreens = searchParams.get("screen") ? searchParams.get("screen")!.split(",") : [];
  const currentStock = searchParams.get("stock") ? searchParams.get("stock")!.split(",") : [];
  const matchAll = searchParams.get("matchAll") === "true";
  const minPrice = searchParams.get("minPrice") || "0";
  const maxPrice = searchParams.get("maxPrice") || "134000";

  // Local price input state
  const [fromPrice, setFromPrice] = useState(minPrice);
  const [toPrice, setToPrice] = useState(maxPrice);

  // Accordion collapsed state (all open by default)
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    brand: true,
    type: true,
    ram: true,
    ssd: true,
    price: true,
    processor: true,
    screen: true,
    stock: true,
  });

  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleSection = (section: string) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  // Helper to toggle a value in a comma-separated query parameter
  const toggleMultiFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    const existing = params.get(key) ? params.get(key)!.split(",") : [];

    let updated: string[];
    if (existing.includes(value)) {
      updated = existing.filter((v) => v !== value);
    } else {
      updated = [...existing, value];
    }

    if (updated.length > 0) {
      params.set(key, updated.join(","));
    } else {
      params.delete(key);
    }

    router.push(`${currentPath}?${params.toString()}`);
  };

  const handlePriceApply = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());
    params.set("minPrice", fromPrice);
    params.set("maxPrice", toPrice);
    router.push(`${currentPath}?${params.toString()}`);
  };

  const toggleMatchAll = (checked: boolean) => {
    const params = new URLSearchParams(searchParams.toString());
    if (checked) {
      params.set("matchAll", "true");
    } else {
      params.delete("matchAll");
    }
    router.push(`${currentPath}?${params.toString()}`);
  };

  const clearAllFilters = () => {
    setFromPrice("0");
    setToPrice("134000");
    router.push(currentPath);
  };

  const totalActiveFilters =
    currentBrands.length +
    currentTypes.length +
    currentRams.length +
    currentSsds.length +
    currentProcessors.length +
    currentScreens.length +
    currentStock.length +
    (minPrice !== "0" || maxPrice !== "134000" ? 1 : 0);

  const filterContent = (
    <div className="space-y-5 text-xs text-slate-800 dark:text-slate-200">
      {/* Header with Active Filters & Reset */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2 font-black text-sm text-slate-900 dark:text-white">
          <Filter className="w-4 h-4 text-primary" />
          <span>Filters</span>
          {totalActiveFilters > 0 && (
            <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
              {totalActiveFilters}
            </span>
          )}
        </div>
        {totalActiveFilters > 0 && (
          <button
            onClick={clearAllFilters}
            className="flex items-center gap-1 text-[11px] font-bold text-red-500 hover:underline"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {/* 1. BRAND */}
      <div className="border-b border-slate-100 dark:border-slate-800/80 pb-4">
        <button
          type="button"
          onClick={() => toggleSection("brand")}
          className="w-full flex items-center justify-between font-bold text-xs text-slate-900 dark:text-white mb-2 select-none hover:text-primary transition-colors"
        >
          <span>Brand({currentBrands.length})</span>
          {openSections.brand ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
        </button>

        {openSections.brand && (
          <div className="space-y-2 mt-2">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Brand</p>
            {[
              { id: "apple", label: "Apple", count: 14 },
              { id: "dell", label: "Dell", count: 52 },
              { id: "hp", label: "HP", count: 35 },
              { id: "lenovo", label: "Lenovo", count: 28 },
            ].map((b) => {
              const isChecked = currentBrands.includes(b.id);
              return (
                <label
                  key={b.id}
                  className="flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group select-none"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleMultiFilter("brand", b.id)}
                      className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary cursor-pointer"
                    />
                    <span className={`text-xs ${isChecked ? "font-bold text-primary" : "text-slate-700 dark:text-slate-300"}`}>
                      {b.label}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">({b.count})</span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* 2. LAPTOP TYPE */}
      <div className="border-b border-slate-100 dark:border-slate-800/80 pb-4">
        <button
          type="button"
          onClick={() => toggleSection("type")}
          className="w-full flex items-center justify-between font-bold text-xs text-slate-900 dark:text-white mb-2 select-none hover:text-primary transition-colors"
        >
          <span>Laptop Type({currentTypes.length})</span>
          {openSections.type ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
        </button>

        {openSections.type && (
          <div className="space-y-2 mt-2">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Laptop Type</p>
              <label className="flex items-center gap-1.5 text-[11px] text-slate-500 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={matchAll}
                  onChange={(e) => toggleMatchAll(e.target.checked)}
                  className="w-3.5 h-3.5 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary"
                />
                <span>Match all</span>
              </label>
            </div>

            {[
              { id: "business", label: "Business Laptop", count: 102 },
              { id: "cad", label: "CAD / 3D work", count: 1 },
              { id: "coding", label: "Coding Laptop", count: 28 },
              { id: "gaming", label: "Gaming Laptop", count: 7 },
              { id: "graphic_design", label: "Graphic Design", count: 1 },
              { id: "multitasking", label: "Multitasking", count: 2 },
              { id: "student", label: "Student Laptop", count: 98 },
              { id: "deals", label: "Top Deals", count: 3 },
              { id: "touchbar", label: "Touch Bar", count: 1 },
              { id: "touchscreen", label: "Touchscreen", count: 7 },
              { id: "video_editing", label: "Video Editing", count: 5 },
            ].map((t) => {
              const isChecked = currentTypes.includes(t.id);
              return (
                <label
                  key={t.id}
                  className="flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group select-none"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleMultiFilter("type", t.id)}
                      className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary cursor-pointer"
                    />
                    <span className={`text-xs ${isChecked ? "font-bold text-primary" : "text-slate-700 dark:text-slate-300"}`}>
                      {t.label}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">({t.count})</span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. RAM */}
      <div className="border-b border-slate-100 dark:border-slate-800/80 pb-4">
        <button
          type="button"
          onClick={() => toggleSection("ram")}
          className="w-full flex items-center justify-between font-bold text-xs text-slate-900 dark:text-white mb-2 select-none hover:text-primary transition-colors"
        >
          <span>Ram({currentRams.length})</span>
          {openSections.ram ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
        </button>

        {openSections.ram && (
          <div className="space-y-2 mt-2">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Ram</p>
            {[
              { id: "8gb", label: "8GB", count: 3 },
              { id: "16gb", label: "16GB", count: 17 },
              { id: "32gb", label: "32GB", count: 4 },
              { id: "8gb_unified", label: "8GB unified memory", count: 1 },
              { id: "up_to_16gb", label: "Up to 16GB", count: 47 },
              { id: "up_to_16gb_ddr4", label: "Up to 16GB DDR4", count: 1 },
              { id: "up_to_32gb", label: "Up to 32GB", count: 54 },
              { id: "up_to_40gb_ddr4", label: "Up to 40GB DDR4", count: 1 },
              { id: "up_to_64gb", label: "Up to 64GB", count: 2 },
              { id: "up_to_128gb", label: "Up to 128GB", count: 2 },
            ].map((r) => {
              const isChecked = currentRams.includes(r.id);
              return (
                <label
                  key={r.id}
                  className="flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group select-none"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleMultiFilter("ram", r.id)}
                      className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary cursor-pointer"
                    />
                    <span className={`text-xs ${isChecked ? "font-bold text-primary" : "text-slate-700 dark:text-slate-300"}`}>
                      {r.label}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">({r.count})</span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* 4. SSD */}
      <div className="border-b border-slate-100 dark:border-slate-800/80 pb-4">
        <button
          type="button"
          onClick={() => toggleSection("ssd")}
          className="w-full flex items-center justify-between font-bold text-xs text-slate-900 dark:text-white mb-2 select-none hover:text-primary transition-colors"
        >
          <span>SSD({currentSsds.length})</span>
          {openSections.ssd ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
        </button>

        {openSections.ssd && (
          <div className="space-y-2 mt-2">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">SSD</p>
            {[
              { id: "128gb", label: "128GB", count: 1 },
              { id: "250gb", label: "250GB", count: 3 },
              { id: "256gb", label: "256GB", count: 108 },
              { id: "512gb", label: "512GB", count: 128 },
              { id: "1tb", label: "1TB", count: 20 },
            ].map((s) => {
              const isChecked = currentSsds.includes(s.id);
              return (
                <label
                  key={s.id}
                  className="flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group select-none"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleMultiFilter("ssd", s.id)}
                      className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary cursor-pointer"
                    />
                    <span className={`text-xs ${isChecked ? "font-bold text-primary" : "text-slate-700 dark:text-slate-300"}`}>
                      {s.label}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">({s.count})</span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* 5. PRICE RANGE (From - To) */}
      <div className="border-b border-slate-100 dark:border-slate-800/80 pb-4">
        <button
          type="button"
          onClick={() => toggleSection("price")}
          className="w-full flex items-center justify-between font-bold text-xs text-slate-900 dark:text-white mb-2 select-none hover:text-primary transition-colors"
        >
          <span>Price</span>
          {openSections.price ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
        </button>

        {openSections.price && (
          <form onSubmit={handlePriceApply} className="space-y-3 mt-2">
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
              <span>₹0 From</span>
              <span>₹1,34,000 To</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-slate-400 uppercase font-bold">From (₹)</label>
                <input
                  type="number"
                  min="0"
                  max="200000"
                  step="1000"
                  value={fromPrice}
                  onChange={(e) => setFromPrice(e.target.value)}
                  placeholder="0"
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-400 uppercase font-bold">To (₹)</label>
                <input
                  type="number"
                  min="0"
                  max="200000"
                  step="1000"
                  value={toPrice}
                  onChange={(e) => setToPrice(e.target.value)}
                  placeholder="134000"
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-700 text-xs font-mono text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-1.5 rounded-lg bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-colors shadow-sm"
            >
              Apply Price Filter
            </button>
          </form>
        )}
      </div>

      {/* 6. PROCESSOR FAMILY */}
      <div className="border-b border-slate-100 dark:border-slate-800/80 pb-4">
        <button
          type="button"
          onClick={() => toggleSection("processor")}
          className="w-full flex items-center justify-between font-bold text-xs text-slate-900 dark:text-white mb-2 select-none hover:text-primary transition-colors"
        >
          <span>Processor family({currentProcessors.length})</span>
          {openSections.processor ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
        </button>

        {openSections.processor && (
          <div className="space-y-2 mt-2">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Processor family</p>
            {[
              { id: "ryzen", label: "AMD Ryzen", count: 3 },
              { id: "m1", label: "Apple M1", count: 2 },
              { id: "i3", label: "Intel core i3", count: 3 },
              { id: "i5", label: "Intel core i5", count: 61 },
              { id: "i7", label: "Intel core i7", count: 43 },
              { id: "i9", label: "Intel core i9", count: 3 },
            ].map((p) => {
              const isChecked = currentProcessors.includes(p.id);
              return (
                <label
                  key={p.id}
                  className="flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group select-none"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleMultiFilter("processor", p.id)}
                      className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary cursor-pointer"
                    />
                    <span className={`text-xs ${isChecked ? "font-bold text-primary" : "text-slate-700 dark:text-slate-300"}`}>
                      {p.label}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">({p.count})</span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* 7. SCREEN SIZE */}
      <div className="border-b border-slate-100 dark:border-slate-800/80 pb-4">
        <button
          type="button"
          onClick={() => toggleSection("screen")}
          className="w-full flex items-center justify-between font-bold text-xs text-slate-900 dark:text-white mb-2 select-none hover:text-primary transition-colors"
        >
          <span>Screen Size({currentScreens.length})</span>
          {openSections.screen ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
        </button>

        {openSections.screen && (
          <div className="space-y-2 mt-2">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Screen Size</p>
            {[
              { id: "14", label: "14 Inch", count: 88 },
              { id: "16_retina", label: '16" Retina Display', count: 2 },
              { id: "11", label: "11 Inch", count: 1 },
              { id: "12.5", label: "12.5 Inch", count: 8 },
              { id: "13", label: "13 Inch", count: 1 },
              { id: "13.3", label: "13.3 Inch", count: 13 },
              { id: "13.6", label: "13.6 Inch", count: 1 },
              { id: "15", label: "15 Inch", count: 3 },
              { id: "15.6", label: "15.6 Inch", count: 10 },
              { id: "16.2", label: "16.2 Inch", count: 1 },
              { id: "13_retina", label: "13 Inch Retina", count: 1 },
              { id: "13.3_retina", label: "13.3 Inch Retina", count: 2 },
            ].map((s) => {
              const isChecked = currentScreens.includes(s.id);
              return (
                <label
                  key={s.id}
                  className="flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group select-none"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleMultiFilter("screen", s.id)}
                      className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary cursor-pointer"
                    />
                    <span className={`text-xs ${isChecked ? "font-bold text-primary" : "text-slate-700 dark:text-slate-300"}`}>
                      {s.label}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">({s.count})</span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* 8. IN STOCK */}
      <div className="pb-2">
        <button
          type="button"
          onClick={() => toggleSection("stock")}
          className="w-full flex items-center justify-between font-bold text-xs text-slate-900 dark:text-white mb-2 select-none hover:text-primary transition-colors"
        >
          <span>In Stock({currentStock.length})</span>
          {openSections.stock ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
        </button>

        {openSections.stock && (
          <div className="space-y-2 mt-2">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">In Stock</p>
            {[
              { id: "in", label: "In stock", count: 34 },
              { id: "out", label: "Out of stock", count: 105 },
            ].map((st) => {
              const isChecked = currentStock.includes(st.id);
              return (
                <label
                  key={st.id}
                  className="flex items-center justify-between p-1.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group select-none"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleMultiFilter("stock", st.id)}
                      className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-primary focus:ring-primary cursor-pointer"
                    />
                    <span className={`text-xs ${isChecked ? "font-bold text-primary" : "text-slate-700 dark:text-slate-300"}`}>
                      {st.label}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400 font-mono">({st.count})</span>
                </label>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Trigger Button */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 shadow-sm"
        >
          <Filter className="w-4 h-4 text-primary" />
          <span>Filters ({totalActiveFilters})</span>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 lg:hidden flex justify-end">
          <div className="w-4/5 max-w-sm bg-white dark:bg-[#0E1A33] h-full p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <Filter className="w-4 h-4 text-primary" />
                <span>Filters ({totalActiveFilters})</span>
              </h3>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterContent}
          </div>
        </div>
      )}

      {/* Desktop Sticky Filter Card */}
      <div className="hidden lg:block bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm sticky top-24 max-h-[85vh] overflow-y-auto">
        {filterContent}
      </div>
    </>
  );
}
