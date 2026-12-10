"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Search, Edit, Trash2, ShieldCheck, Check, AlertCircle } from "lucide-react";

export function AdminInventoryClient({
  initialLaptops,
  brands,
}: {
  initialLaptops: any[];
  brands: any[];
}) {
  const [laptops, setLaptops] = useState(initialLaptops);
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);

  // New Laptop State
  const [title, setTitle] = useState("");
  const [brandId, setBrandId] = useState(brands[0]?.id || "");
  const [modelName, setModelName] = useState("");
  const [sellingPrice, setSellingPrice] = useState(25000);
  const [mrp, setMrp] = useState(85000);
  const [grade, setGrade] = useState("A_PLUS");
  const [warrantyMonths, setWarrantyMonths] = useState(12);
  const [processor, setProcessor] = useState("Intel Core i5");
  const [ramGb, setRamGb] = useState(16);
  const [storageGb, setStorageGb] = useState(512);
  const [quantity, setQuantity] = useState(3);
  const [creating, setCreating] = useState(false);

  const filtered = laptops.filter(
    (l) =>
      l.title.toLowerCase().includes(search.toLowerCase()) ||
      l.sku.toLowerCase().includes(search.toLowerCase()) ||
      l.modelName.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreateLaptop = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);

    try {
      const res = await fetch("/api/admin/laptops/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          brandId,
          modelName,
          sellingPricePaise: sellingPrice * 100,
          mrpPaise: mrp * 100,
          grade,
          warrantyMonths: Number(warrantyMonths),
          processor,
          ramGb: Number(ramGb),
          storageGb: Number(storageGb),
          quantity: Number(quantity),
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setLaptops([data.laptop, ...laptops]);
        setModalOpen(false);
      } else {
        alert(data.error || "Failed to create laptop");
      }
    } catch {
      alert("Network error creating laptop");
    } finally {
      setCreating(false);
    }
  };

  const handleUpdateStock = async (laptopId: string, newQty: number) => {
    try {
      const res = await fetch("/api/admin/laptops/update-stock", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ laptopId, quantity: newQty }),
      });
      if (res.ok) {
        setLaptops(
          laptops.map((l) =>
            l.id === laptopId
              ? { ...l, quantity: newQty, inStock: newQty > 0, status: newQty > 0 ? "AVAILABLE" : "SOLD" }
              : l
          )
        );
      }
    } catch {}
  };

  const handleDelete = async (laptopId: string) => {
    if (!confirm("Are you sure you want to delete this laptop?")) return;
    try {
      await fetch(`/api/admin/laptops/delete?id=${laptopId}`, { method: "DELETE" });
      setLaptops(laptops.filter((l) => l.id !== laptopId));
    } catch {}
  };

  const formatPrice = (paise: number) => {
    return `₹${(paise / 100).toLocaleString("en-IN")}`;
  };

  return (
    <div className="space-y-6">
      {/* Top action bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white">Laptop Inventory</h1>
          <p className="text-xs text-slate-400">
            Total units tracked: {laptops.length} models across brands
          </p>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Search SKU, title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-3 py-2 rounded-xl bg-[#0B1220] border border-slate-800 text-xs text-white focus:outline-none focus:ring-1 focus:ring-primary"
          />

          <button
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add Laptop</span>
          </button>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="rounded-3xl bg-[#0E1A33] border border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0B1220] text-slate-400 font-bold uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-4">Model &amp; SKU</th>
                <th className="p-4">Grade</th>
                <th className="p-4">Key Specs</th>
                <th className="p-4">Selling Price</th>
                <th className="p-4">Warranty</th>
                <th className="p-4">Stock Qty</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {filtered.map((laptop) => (
                <tr key={laptop.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-4">
                    <p className="font-bold text-white text-sm">{laptop.title}</p>
                    <span className="font-mono text-[10px] text-primary">{laptop.sku}</span>
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-900 border border-slate-700">
                      {laptop.grade}
                    </span>
                  </td>
                  <td className="p-4 text-[11px] text-slate-400">
                    {laptop.processor} • {laptop.ramGb}GB • {laptop.storageGb}GB SSD
                  </td>
                  <td className="p-4 font-bold text-white">
                    {formatPrice(laptop.sellingPricePaise)}
                  </td>
                  <td className="p-4">{laptop.warrantyMonths} Months</td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleUpdateStock(laptop.id, Math.max(0, laptop.quantity - 1))}
                        className="w-6 h-6 rounded bg-slate-800 text-white font-bold hover:bg-slate-700"
                      >
                        -
                      </button>
                      <span className="font-mono font-bold w-6 text-center">{laptop.quantity}</span>
                      <button
                        onClick={() => handleUpdateStock(laptop.id, laptop.quantity + 1)}
                        className="w-6 h-6 rounded bg-slate-800 text-white font-bold hover:bg-slate-700"
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        laptop.inStock && laptop.quantity > 0
                          ? "bg-emerald-950 text-emerald-400 border border-emerald-800"
                          : "bg-red-950 text-red-400 border border-red-800"
                      }`}
                    >
                      {laptop.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button
                      onClick={() => handleDelete(laptop.id)}
                      className="p-1.5 rounded-lg text-red-400 hover:bg-red-950/40"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Laptop Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-xl w-full bg-[#0E1A33] border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto text-xs">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white font-bold"
            >
              ✕
            </button>

            <h3 className="text-lg font-black text-white mb-4">Add New Refurbished Laptop</h3>

            <form onSubmit={handleCreateLaptop} className="space-y-4">
              <div>
                <label className="block font-bold text-slate-300 mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Dell Latitude 7490 Core i5 (16GB RAM / 512GB SSD)"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Brand *</label>
                  <select
                    value={brandId}
                    onChange={(e) => setBrandId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white cursor-pointer"
                  >
                    {brands.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Model Name *</label>
                  <input
                    type="text"
                    required
                    value={modelName}
                    onChange={(e) => setModelName(e.target.value)}
                    placeholder="e.g. Latitude 7490"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Selling Price (₹ INR) *</label>
                  <input
                    type="number"
                    required
                    value={sellingPrice}
                    onChange={(e) => setSellingPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">MRP Struck (₹ INR) *</label>
                  <input
                    type="number"
                    required
                    value={mrp}
                    onChange={(e) => setMrp(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Grade</label>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
                  >
                    <option value="A_PLUS">Grade A+</option>
                    <option value="A">Grade A</option>
                    <option value="B">Grade B</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Warranty (Months)</label>
                  <select
                    value={warrantyMonths}
                    onChange={(e) => setWarrantyMonths(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
                  >
                    <option value={6}>6 Months</option>
                    <option value={12}>12 Months</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Stock Units</label>
                  <input
                    type="number"
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={creating}
                className="w-full py-3 rounded-2xl bg-primary hover:bg-primary-hover text-white font-bold text-xs shadow-md mt-4"
              >
                {creating ? "Adding Unit to Database..." : "Save Laptop to Inventory"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
