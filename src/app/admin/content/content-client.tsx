"use client";

import React, { useState } from "react";
import { Check, X, Star, FileText, Bell, MessageSquare } from "lucide-react";

export function AdminContentClient({
  reviews: initialReviews,
  faqs: initialFaqs,
  settings,
}: {
  reviews: any[];
  faqs: any[];
  settings: any[];
}) {
  const [reviews, setReviews] = useState(initialReviews);
  const [faqs, setFaqs] = useState(initialFaqs);
  const [activeTab, setActiveTab] = useState<"reviews" | "announcements" | "faqs">("reviews");

  const handleReviewAction = async (reviewId: string, status: "APPROVED" | "REJECTED") => {
    try {
      await fetch("/api/admin/reviews/moderate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reviewId, status }),
      });
      setReviews(
        reviews.map((r) => (r.id === reviewId ? { ...r, status } : r))
      );
    } catch {
      alert("Failed to moderate review");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white">Content Management</h1>
          <p className="text-xs text-slate-400">
            Moderate customer reviews, announcement tickers, and FAQs
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveTab("reviews")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              activeTab === "reviews"
                ? "bg-primary text-white"
                : "bg-[#0B1220] border border-slate-800 text-slate-400"
            }`}
          >
            Review Moderation ({reviews.filter((r) => r.status === "PENDING").length} Pending)
          </button>

          <button
            onClick={() => setActiveTab("faqs")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              activeTab === "faqs"
                ? "bg-primary text-white"
                : "bg-[#0B1220] border border-slate-800 text-slate-400"
            }`}
          >
            FAQs ({faqs.length})
          </button>
        </div>
      </div>

      {activeTab === "reviews" && (
        <div className="rounded-3xl bg-[#0E1A33] border border-slate-800 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#0B1220] text-slate-400 font-bold uppercase text-[10px] tracking-wider border-b border-slate-800">
                <tr>
                  <th className="p-4">Customer &amp; City</th>
                  <th className="p-4">Rating</th>
                  <th className="p-4">Review Content</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Moderation Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-200">
                {reviews.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-4">
                      <p className="font-bold text-white">{r.authorName}</p>
                      <span className="text-[10px] text-slate-400">{r.authorCity}</span>
                    </td>
                    <td className="p-4 font-bold text-amber-400">
                      ★ {r.rating} / 5
                    </td>
                    <td className="p-4 max-w-md">
                      <p className="font-bold text-white">{r.title}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2">{r.content}</p>
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                          r.status === "APPROVED"
                            ? "bg-emerald-950 text-emerald-400 border border-emerald-800"
                            : r.status === "PENDING"
                            ? "bg-amber-950 text-amber-400 border border-amber-800"
                            : "bg-red-950 text-red-400 border border-red-800"
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      {r.status !== "APPROVED" && (
                        <button
                          onClick={() => handleReviewAction(r.id, "APPROVED")}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px]"
                        >
                          Approve
                        </button>
                      )}
                      {r.status !== "REJECTED" && (
                        <button
                          onClick={() => handleReviewAction(r.id, "REJECTED")}
                          className="px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-[11px]"
                        >
                          Reject
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "faqs" && (
        <div className="space-y-3">
          {faqs.map((f) => (
            <div key={f.id} className="p-4 rounded-2xl bg-[#0E1A33] border border-slate-800 text-xs">
              <span className="text-[10px] font-bold text-primary uppercase">{f.category}</span>
              <h4 className="font-bold text-white text-sm mt-0.5">{f.question}</h4>
              <p className="text-slate-400 mt-1">{f.answer}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
