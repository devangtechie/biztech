"use client";

import React, { useState } from "react";
import { Inbox, CheckCircle2, Phone, Mail, Clock, MessageCircle } from "lucide-react";

export function AdminSellRequestsClient({ initialRequests }: { initialRequests: any[] }) {
  const [requests, setRequests] = useState(initialRequests);

  const handleStatusChange = async (requestId: string, status: string, estimatedValue?: number) => {
    try {
      await fetch(`/api/admin/sell-requests/update-status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId, status, estimatedValue }),
      });
      setRequests(
        requests.map((r) => (r.id === requestId ? { ...r, status } : r))
      );
    } catch {
      alert("Failed to update sell request");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white">Sell To Us Valuation Inbox</h1>
          <p className="text-xs text-slate-400">
            Total submissions: {requests.length} requests from retail customers
          </p>
        </div>
      </div>

      <div className="rounded-3xl bg-[#0E1A33] border border-slate-800 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0B1220] text-slate-400 font-bold uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-4">Customer</th>
                <th className="p-4">Laptop Submitted</th>
                <th className="p-4">Age &amp; Condition</th>
                <th className="p-4">Specs &amp; Box</th>
                <th className="p-4">Expected Price</th>
                <th className="p-4">Pickup City</th>
                <th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {requests.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-slate-400">
                    <Inbox className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                    <p className="font-bold text-white text-sm">No Customer Sell Requests Yet</p>
                    <p className="text-[11px] text-slate-500 max-w-sm mx-auto mt-1">
                      When visitors submit laptops through the &quot;Sell Old Laptop&quot; valuation portal, requests will appear here in real time.
                    </p>
                  </td>
                </tr>
              ) : (
                requests.map((r) => (
                <tr key={r.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-4">
                    <p className="font-bold text-white">{r.customerName}</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-slate-400 font-mono text-[11px]">{r.customerPhone}</span>
                      <a
                        href={`https://wa.me/${(r.customerPhone || '').replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                          `Hello ${r.customerName}, regarding your request to sell your ${r.brand} ${r.modelName} on Neoatom Biztech Solutions. Please share 4 clear photos and battery health report so we can finalize the best purchase valuation for you!`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1 rounded-md bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600 hover:text-white transition-colors"
                        title="Chat valuation on WhatsApp"
                      >
                        <MessageCircle className="w-3 h-3" />
                      </a>
                    </div>
                  </td>
                  <td className="p-4">
                    <p className="font-bold text-primary">{r.brand} {r.modelName}</p>
                    <span className="text-[10px] text-slate-400">{r.processor || "Standard CPU"}</span>
                  </td>
                  <td className="p-4">
                    <p className="font-medium text-slate-300">{r.conditionGrade}</p>
                    <span className="text-[10px] text-slate-500">{r.ageMonths} months old</span>
                  </td>
                  <td className="p-4 text-[11px] text-slate-400">
                    {r.ramGb ? `${r.ramGb}GB RAM / ${r.storageGb}GB SSD` : "Base config"} • {r.hasOriginalCharger ? "Charger incl." : "No charger"}
                  </td>
                  <td className="p-4 font-mono font-bold text-white">
                    {r.expectedPrice ? `₹${r.expectedPrice.toLocaleString("en-IN")}` : "Open to Offer"}
                  </td>
                  <td className="p-4 font-medium text-slate-300">
                    {r.pickupCity} ({r.pickupPincode})
                  </td>
                  <td className="p-4">
                    <select
                      value={r.status}
                      onChange={(e) => handleStatusChange(r.id, e.target.value)}
                      className="px-2 py-1 rounded-lg bg-slate-950 border border-slate-700 text-white font-bold text-xs cursor-pointer"
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="UNDER_REVIEW">UNDER_REVIEW</option>
                      <option value="ESTIMATE_SENT">ESTIMATE_SENT</option>
                      <option value="PICKUP_SCHEDULED">PICKUP_SCHEDULED</option>
                      <option value="COMPLETED">COMPLETED</option>
                      <option value="REJECTED">REJECTED</option>
                    </select>
                  </td>
                </tr>
              )))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
