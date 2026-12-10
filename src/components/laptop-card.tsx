"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Star, ShieldCheck, Heart, ShoppingCart, MessageCircle, Zap } from "lucide-react";
import { useCart, CartLaptop } from "@/lib/cart-context";
import { BuyNowModal } from "@/components/buy-now-modal";

export interface LaptopCardProps {
  id: string;
  slug: string;
  title: string;
  brandName: string;
  modelName: string;
  mrpPaise: number;
  sellingPricePaise: number;
  discountPercent: number;
  grade: string;
  warrantyMonths: number;
  processor: string;
  ramGb: number;
  storageGb: number;
  displaySizeInches: number;
  inStock: boolean;
  quantity: number;
  status: string;
  ratingAverage: number;
  reviewCount: number;
  imageUrl?: string;
  secondaryImageUrl?: string;
  isFeatured?: boolean;
}

export function LaptopCard({
  id,
  slug,
  title,
  brandName,
  modelName,
  mrpPaise,
  sellingPricePaise,
  discountPercent,
  grade,
  warrantyMonths,
  processor,
  ramGb,
  storageGb,
  displaySizeInches,
  inStock,
  quantity,
  status,
  ratingAverage,
  reviewCount,
  imageUrl = "https://cdn.shopify.com/s/files/1/0777/7900/9789/files/lenovo-thinkpad-t14s-gen-1-front-view.png",
  secondaryImageUrl,
}: LaptopCardProps) {
  const { addToCart, isInWishlist, toggleWishlist } = useCart();
  const isSoldOut = !inStock || quantity <= 0 || status === "SOLD";
  const isWishlisted = isInWishlist(id);
  const [buyNowOpen, setBuyNowOpen] = useState(false);

  const gradeBadgeClass =
    grade === "A_PLUS"
      ? "badge-grade-aplus"
      : grade === "A"
      ? "badge-grade-a"
      : "badge-grade-b";

  const gradeLabel =
    grade === "A_PLUS" ? "Grade A+ (Like New)" : grade === "A" ? "Grade A (Excellent)" : "Grade B (Very Good)";

  const formatPrice = (paise: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(paise / 100);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isSoldOut) return;
    const item: CartLaptop = {
      id,
      title,
      slug,
      brandName,
      modelName,
      mrpPaise,
      sellingPricePaise,
      grade,
      warrantyMonths,
      imageUrl,
      processor,
      ramGb,
      storageGb,
    };
    addToCart(item);
  };

  const productHref = `/products/${slug}`;

  return (
    <div className="group relative bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 rounded-xl sm:rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-primary/50 transition-all duration-300 flex flex-col justify-between h-full w-full">
      {/* Top Media & Badges */}
      <div className="relative aspect-[4/3] bg-white dark:bg-[#07090F] overflow-hidden p-2 sm:p-4 flex items-center justify-center border-b border-slate-100 dark:border-slate-800/60">
        <Link href={productHref} className="block w-full h-full relative group/img focus:outline-none">
          {/* Primary Studio Photo (Front View) */}
          <img
            src={imageUrl}
            alt={title}
            loading="lazy"
            className={`w-full h-full object-contain transition-all duration-500 ease-in-out ${
              secondaryImageUrl && !isSoldOut
                ? "group-hover/img:opacity-0 group-hover:opacity-0 group-hover/img:scale-95 group-hover:scale-95"
                : "group-hover/img:scale-105 group-hover:scale-105"
            } ${isSoldOut ? "grayscale opacity-50" : "opacity-100 scale-100"}`}
          />

          {/* Secondary Photo (Angle / Alternate View - Smooth Hover Swap) */}
          {secondaryImageUrl && !isSoldOut && (
            <img
              src={secondaryImageUrl}
              alt={`${title} alternate view`}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-contain opacity-0 scale-95 group-hover/img:opacity-100 group-hover/img:scale-100 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-in-out pointer-events-none"
            />
          )}
        </Link>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(id);
          }}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute top-2 right-2 sm:top-3 sm:right-3 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 hover:text-red-500 flex items-center justify-center backdrop-blur-sm shadow-sm transition-transform active:scale-90"
        >
          <Heart className={`w-3 h-3 sm:w-4 sm:h-4 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
        </button>

        {/* Discount & Grade Badges */}
        <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-col gap-1 sm:gap-1.5 items-start pointer-events-none">
          {discountPercent > 0 && !isSoldOut && (
            <span className="bg-accent text-slate-900 text-[8px] sm:text-[10px] font-black uppercase px-1.5 sm:px-2 py-0.5 rounded-full shadow-sm">
              {discountPercent}% OFF
            </span>
          )}

          <span className={`text-[8px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-full shadow-sm ${gradeBadgeClass}`}>
            {gradeLabel}
          </span>
        </div>

        {/* Sold Out or Only X Left state */}
        {isSoldOut ? (
          <div className="absolute inset-0 bg-slate-950/45 backdrop-blur-[2px] flex items-center justify-center pointer-events-none">
            <span className="bg-slate-900/95 text-white text-[9px] sm:text-xs font-black uppercase tracking-widest px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-white/20 shadow-lg">
              Sold Out
            </span>
          </div>
        ) : quantity <= 3 ? (
          <div className="absolute bottom-1.5 left-1.5 sm:bottom-2 sm:left-2 bg-amber-500/95 text-slate-950 text-[8px] sm:text-[10px] font-bold px-1.5 sm:px-2 py-0.5 rounded-md shadow-sm pointer-events-none">
            ⚡ {quantity} left
          </div>
        ) : null}
      </div>

      {/* Content Section */}
      <div className="p-2.5 sm:p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Brand & Star Rating */}
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="font-bold text-primary uppercase text-[9px] sm:text-[11px] tracking-wider">{brandName}</span>
            {reviewCount > 0 ? (
              <div className="flex items-center gap-0.5 sm:gap-1 text-amber-500 font-semibold text-[9px] sm:text-[11px]">
                <Star className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 fill-current" />
                <span>{ratingAverage.toFixed(1)}</span>
                <span className="text-slate-400 font-normal">({reviewCount})</span>
              </div>
            ) : null}
          </div>

          {/* Title */}
          <Link href={productHref}>
            <h3 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white line-clamp-2 hover:text-primary transition-colors leading-tight sm:leading-snug">
              {title}
            </h3>
          </Link>

          {/* Key Specs Pills */}
          <div className="mt-2 flex flex-wrap gap-1 sm:gap-1.5 text-[9px] sm:text-[11px] text-slate-600 dark:text-slate-300">
            <span className="px-1.5 sm:px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#12234A] border border-slate-200 dark:border-slate-700/60 font-medium">
              {ramGb}GB
            </span>
            <span className="px-1.5 sm:px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#12234A] border border-slate-200 dark:border-slate-700/60 font-medium">
              {storageGb}GB
            </span>
            <span className="px-1.5 sm:px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#12234A] border border-slate-200 dark:border-slate-700/60 font-medium">
              {displaySizeInches}&quot;
            </span>
          </div>
        </div>

        {/* Pricing & Warranty */}
        <div className="mt-2.5 sm:mt-4 pt-2 sm:pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-baseline gap-1.5 sm:gap-2">
            <span className="text-sm sm:text-lg font-black text-slate-900 dark:text-white">
              {formatPrice(sellingPricePaise)}
            </span>
            {mrpPaise > sellingPricePaise && (
              <span className="text-[10px] sm:text-xs text-slate-400 line-through">
                {formatPrice(mrpPaise)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1 text-[9px] sm:text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-1">
            <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
            <span className="truncate">{warrantyMonths}M Warranty</span>
          </div>

          <div className="flex items-center justify-between text-[9px] sm:text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-medium">
            <span className="truncate">EMI <strong className="text-slate-900 dark:text-white font-mono">₹{new Intl.NumberFormat('en-IN').format(Math.round(sellingPricePaise / 100 / 6))}/m</strong></span>
            <span className="text-[8px] sm:text-[9px] px-1 sm:px-1.5 py-0.2 rounded bg-amber-500/15 text-amber-700 dark:text-amber-400 font-bold shrink-0">0% EMI</span>
          </div>

          {/* Action Buttons: Buy It Now & Live Chat */}
          <div className="mt-2.5 sm:mt-3 grid grid-cols-2 gap-1 sm:gap-2">
            <button
              type="button"
              disabled={isSoldOut}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (!isSoldOut) setBuyNowOpen(true);
              }}
              className={`inline-flex items-center justify-center gap-1 py-1.5 sm:py-2 px-1 sm:px-1.5 rounded-lg sm:rounded-xl text-[9px] sm:text-[11px] font-bold transition-all active:scale-95 shadow-sm ${
                isSoldOut
                  ? "bg-slate-200 dark:bg-slate-800 text-slate-400 cursor-not-allowed"
                  : "bg-primary hover:bg-primary-hover text-white hover:shadow-md"
              }`}
            >
              <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
              <span>{isSoldOut ? "Out of Stock" : "Buy now"}</span>
            </button>

            <a
              href={`https://wa.me/918920829542?text=${encodeURIComponent(
                `*INQUIRY FOR REFURBISHED LAPTOP*\n💻 *Model:* ${title}\n⚙️ *Specs:* ${processor} | ${ramGb}GB RAM | ${storageGb}GB SSD | Grade ${grade}\n💰 *Price:* ${formatPrice(sellingPricePaise)}\n📸 *Laptop Photos & Details:* https://biztechsolutions.in/products/${slug}\n\nHello Neoatom Biztech team, please share real unboxing photos of this unit and let me know when we can do a quick WhatsApp video call to inspect it.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center justify-center gap-1 py-1.5 sm:py-2 px-1 sm:px-1.5 rounded-lg sm:rounded-xl text-[9px] sm:text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:hover:bg-emerald-900/60 border border-emerald-200 dark:border-emerald-800/60 transition-colors shadow-sm"
            >
              <MessageCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              <span>Live Chat</span>
            </a>
          </div>
        </div>
      </div>

      {/* Buy It Now Payment Option Modal */}
      <BuyNowModal
        isOpen={buyNowOpen}
        onClose={() => setBuyNowOpen(false)}
        laptop={{
          id,
          slug,
          title,
          brandName,
          modelName,
          mrpPaise,
          sellingPricePaise,
          grade,
          warrantyMonths,
          processor,
          ramGb,
          storageGb,
          imageUrl,
        }}
      />
    </div>
  );
}
