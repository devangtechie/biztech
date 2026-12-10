"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, ShieldCheck, ChevronLeft, ChevronRight, MessageSquarePlus } from "lucide-react";

export interface ReviewItem {
  id: string;
  authorName: string;
  authorCity: string;
  rating: number;
  title: string;
  content: string;
  verifiedBuyer: boolean;
  createdAt: string | Date;
}

export function ReviewsCarousel({ reviews }: { reviews: ReviewItem[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prev = () => {
    setCurrentIndex((prevIdx) => (prevIdx === 0 ? Math.max(0, reviews.length - 3) : prevIdx - 1));
  };

  const next = () => {
    setCurrentIndex((prevIdx) => (prevIdx >= reviews.length - 3 ? 0 : prevIdx + 1));
  };

  const displayedReviews = reviews.slice(currentIndex, currentIndex + 3);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Customer Testimonials
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
            Real Experiences from Verified Buyers
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Read authentic feedback from students, coders, and professionals who purchased certified laptops from us.
          </p>
        </div>

        <div className="mt-4 sm:mt-0 flex items-center gap-3">
          <Link
            href="/reviews"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-primary hover:border-primary transition-colors"
          >
            <MessageSquarePlus className="w-3.5 h-3.5" />
            <span>Write a Review</span>
          </Link>

          <div className="flex items-center gap-1.5">
            <button
              onClick={prev}
              aria-label="Previous reviews"
              className="w-9 h-9 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-primary hover:border-primary transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              aria-label="Next reviews"
              className="w-9 h-9 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-primary hover:border-primary transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Review Cards Grid */}
      {reviews.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {displayedReviews.map((rev) => (
            <div
              key={rev.id}
              className="p-6 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between"
            >
              <div>
                {/* Stars */}
                <div className="flex items-center gap-1 text-amber-500 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${i < rev.rating ? "fill-current" : "text-slate-300 dark:text-slate-700"}`}
                    />
                  ))}
                </div>

                {/* Title & Content */}
                <h4 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                  {rev.title}
                </h4>
                <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-4">
                  &ldquo;{rev.content}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                <div>
                  <p className="font-bold text-xs text-slate-900 dark:text-white">{rev.authorName}</p>
                  <p className="text-[11px] text-slate-400">{rev.authorCity}</p>
                </div>

                {rev.verifiedBuyer && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
                    <ShieldCheck className="w-3 h-3" />
                    Verified Buyer
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 text-center max-w-2xl mx-auto shadow-sm">
          <div className="w-12 h-12 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center mb-3">
            <MessageSquarePlus className="w-6 h-6" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
            Be the First to Review!
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
            Purchased a certified laptop from Neoatom Biztech Solutions? Share your experience with fellow students, coders, and professionals.
          </p>
          <div className="mt-5">
            <Link
              href="/reviews"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-colors shadow-md"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>Write a Customer Review</span>
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
