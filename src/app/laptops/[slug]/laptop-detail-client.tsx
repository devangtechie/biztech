"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart, CartLaptop } from "@/lib/cart-context";
import { tokens } from "@/styles/tokens";
import { BuyNowModal } from "@/components/buy-now-modal";
import { EmiModal } from "@/components/emi-modal";
import {
  Star,
  ShieldCheck,
  Truck,
  RotateCcw,
  Video,
  MessageCircle,
  Heart,
  ShoppingCart,
  Check,
  Sparkles,
  Info,
  Calendar,
  Layers,
  Cpu,
  HardDrive,
  Monitor,
  Battery,
  Zap,
  Package,
  FileText,
  BadgePercent,
  CheckCircle2,
  Clock,
  ArrowRight,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  X,
  CreditCard,
  MapPin,
  Phone,
  Mail,
  Flame,
  Minus,
  Plus,
} from "lucide-react";

export function LaptopDetailClient({ laptop }: { laptop: any }) {
  const router = useRouter();
  const { addToCart, isInWishlist, toggleWishlist } = useCart();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [mediaModalOpen, setMediaModalOpen] = useState(false);
  const [buyNowModalOpen, setBuyNowModalOpen] = useState(false);
  const [emiModalOpen, setEmiModalOpen] = useState(false);

  // Variant Configuration States
  const [selectedRam, setSelectedRam] = useState<number>(laptop.ramGb || 16);
  const [selectedSsd, setSelectedSsd] = useState<number>(laptop.storageGb || 512);
  const [selectedWarranty, setSelectedWarranty] = useState<number>(laptop.warrantyMonths || 6);
  const [selectedGrade, setSelectedGrade] = useState<string>(laptop.grade || "A");
  const [quantity, setQuantity] = useState<number>(1);

  // Store information dropdown toggle
  const [showStoreInfo, setShowStoreInfo] = useState(false);

  // Pincode and Delivery States
  const [pincode, setPincode] = useState("");
  const [pincodeStatus, setPincodeStatus] = useState<{
    success: boolean;
    estimate: string;
    timeline: string;
  } | null>(null);

  // Video Demo Modal
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoDate, setDemoDate] = useState("");
  const [demoTime, setDemoTime] = useState("11:30 AM");
  const [demoName, setDemoName] = useState("");
  const [demoPhone, setDemoPhone] = useState("");
  const [demoEmail, setDemoEmail] = useState("");
  const [demoNotes, setDemoNotes] = useState("");
  const [demoConsent, setDemoConsent] = useState(true);
  const [demoSubmitting, setDemoSubmitting] = useState(false);
  const [demoSuccess, setDemoSuccess] = useState<any | null>(null);

  const isSoldOut = !laptop.inStock || laptop.quantity <= 0 || laptop.status === "SOLD";
  const isWishlisted = isInWishlist(laptop.id);
  
  // Build images array with Warranty Badge
  const rawImages = laptop.images && laptop.images.length > 0 ? [...laptop.images] : [
    { url: "https://cdn.shopify.com/s/files/1/0777/7900/9789/files/lenovo-thinkpad-t14s-gen-1-front-view.png", altText: laptop.title }
  ];
  
  // If warranty badge is not already in images, add it as the warranty certificate badge
  const hasBadge = rawImages.some((img: any) => img.url?.includes("warranty-badge"));
  const images = hasBadge ? rawImages : [
    ...rawImages,
    {
      url: "/images/specs/warranty-badge.jpg",
      altText: "Neoatom Biztech Solutions 1 Year Warranty and customer support badge"
    }
  ];

  const currentImage = images[selectedImageIndex]?.url || images[0]?.url;

  // Dynamic Price Calculation based on selected configuration
  const calculateSellingPrice = () => {
    let price = laptop.sellingPricePaise;

    // RAM adjustment relative to base
    if (selectedRam === 8 && laptop.ramGb >= 16) price -= 150000;
    if (selectedRam === 16 && laptop.ramGb === 8) price += 150000;
    if (selectedRam === 32 && laptop.ramGb <= 16) price += 280000;
    if (selectedRam === 64) price += 550000;

    // SSD adjustment relative to base
    if (selectedSsd === 256 && laptop.storageGb === 1024) price -= 500000;
    if (selectedSsd === 512 && laptop.storageGb === 1024) price -= 200000;
    if (selectedSsd === 256 && laptop.storageGb === 512) price -= 150000;
    if (selectedSsd === 512 && laptop.storageGb === 256) price += 150000;
    if (selectedSsd === 1024 && laptop.storageGb === 512) price += 250000;
    if (selectedSsd === 1024 && laptop.storageGb === 256) price += 400000;

    // Warranty adjustment
    if (selectedWarranty === 12 && laptop.warrantyMonths < 12) price += 149900;

    return Math.max(price, 1000000);
  };

  const calculatedPricePaise = calculateSellingPrice();
  const calculatedMrpPaise = Math.max(laptop.mrpPaise, calculatedPricePaise + 1500000);

  const formatPrice = (paise: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(paise / 100);
  };

  const handleAddToCart = () => {
    if (isSoldOut) return;
    const item: CartLaptop = {
      id: laptop.id,
      title: `${laptop.modelName} (${selectedRam}GB RAM / ${selectedSsd >= 1000 ? "1TB" : `${selectedSsd}GB`} SSD)`,
      slug: laptop.slug,
      brandName: laptop.brandName,
      modelName: laptop.modelName,
      mrpPaise: calculatedMrpPaise,
      sellingPricePaise: calculatedPricePaise,
      grade: selectedGrade,
      warrantyMonths: selectedWarranty,
      imageUrl: currentImage,
      processor: laptop.processor,
      ramGb: selectedRam,
      storageGb: selectedSsd,
    };
    for (let i = 0; i < quantity; i++) {
      addToCart(item);
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/cart");
  };

  const checkPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPin = pincode.trim();
    if (!/^[1-9][0-9]{5}$/.test(cleanPin)) {
      setPincodeStatus({
        success: false,
        estimate: "Invalid PIN Code",
        timeline: "Please enter a valid 6-digit Indian PIN code.",
      });
      return;
    }

    const today = new Date();
    if (cleanPin.startsWith("11") || cleanPin.startsWith("20") || cleanPin.startsWith("12")) {
      const deliveryDate = new Date(today);
      deliveryDate.setDate(today.getDate() + 2);
      setPincodeStatus({
        success: true,
        estimate: `Estimated by ${deliveryDate.toLocaleDateString("en-IN", { weekday: "short", month: "short", day: "numeric" })}`,
        timeline: "Delhi NCR Express: 1–2 Business Days. Same-day Nehru Place dispatch available.",
      });
    } else if (cleanPin.startsWith("40") || cleanPin.startsWith("56") || cleanPin.startsWith("50") || cleanPin.startsWith("60") || cleanPin.startsWith("41")) {
      const deliveryDate = new Date(today);
      deliveryDate.setDate(today.getDate() + 3);
      setPincodeStatus({
        success: true,
        estimate: `Estimated by ${deliveryDate.toLocaleDateString("en-IN", { weekday: "short", month: "short", day: "numeric" })}`,
        timeline: "Metro Air Express: 2–3 Business Days via Blue Dart / Delhivery.",
      });
    } else {
      const deliveryDate = new Date(today);
      deliveryDate.setDate(today.getDate() + 5);
      setPincodeStatus({
        success: true,
        estimate: `Estimated by ${deliveryDate.toLocaleDateString("en-IN", { weekday: "short", month: "short", day: "numeric" })}`,
        timeline: "Standard Pan-India: 4–6 Business Days with shockproof packaging.",
      });
    }
  };

  const handleBookDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setDemoSubmitting(true);
    try {
      const res = await fetch("/api/video-meetings/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: demoName,
          customerPhone: demoPhone,
          customerEmail: demoEmail,
          laptopId: laptop.id,
          scheduledDate: demoDate || new Date().toISOString().split("T")[0],
          scheduledTimeSlot: demoTime,
          customerNotes: demoNotes,
          userConsentGiven: demoConsent,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setDemoSuccess(data.meeting);
      } else {
        alert(data.error || "Failed to schedule live demo. Please try again.");
      }
    } catch {
      alert("Network error scheduling demo call.");
    } finally {
      setDemoSubmitting(false);
    }
  };

  return (
    <div>
      {/* =========================================================================
          UPPER SECTION: 2-COLUMN SPLIT (EXACT REFERENCE PARITY)
          Left: Gallery & Detailed Specs Table Directly Under Image
          Right: Title, Price, EMI, Urgency, Variants, Buttons, Pickup, Coupon,
                 6 Spec Cards with Icons, Contact Desk, Payment Methods
         ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* =========================================================
            LEFT COLUMN (6 Cols):
            1. Media Gallery (Main Image, Lightbox Trigger, 1 of N)
            2. Thumbnail Strip (including Warranty Badge)
            3. Detailed Specifications Table Directly Under Images
           ========================================================= */}
        <div className="lg:col-span-6 space-y-6">
          {/* Main Display Image */}
          <div className="relative aspect-[4/3] rounded-3xl bg-white dark:bg-[#07090F] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm group p-4 sm:p-6 flex items-center justify-center">
            <img
              src={currentImage}
              alt={images[selectedImageIndex]?.altText || laptop.title}
              className={`w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 cursor-pointer ${
                isSoldOut ? "grayscale opacity-70" : ""
              }`}
              onClick={() => setMediaModalOpen(true)}
            />

            {/* Top-Left Trust Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-md flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{selectedWarranty === 12 ? "1 Year Warranty" : "6 Months Warranty"}</span>
              </span>
              <span className="bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                Grade {selectedGrade === "A_PLUS" ? "A+ Like New" : "A Certified"}
              </span>
            </div>

            {/* Top-Right: Image Counter & Lightbox Button */}
            <div className="absolute top-4 right-4 flex items-center gap-2">
              <button
                onClick={() => setMediaModalOpen(true)}
                aria-label={`Open media ${selectedImageIndex + 1} in modal`}
                className="px-2.5 py-1 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-800 dark:text-slate-200 text-xs font-mono font-bold backdrop-blur-sm shadow hover:bg-white dark:hover:bg-slate-900 transition-all flex items-center gap-1"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>{selectedImageIndex + 1} / {images.length}</span>
              </button>

              <button
                onClick={() => toggleWishlist(laptop.id)}
                aria-label="Save to Wishlist"
                className="w-8 h-8 rounded-full bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 hover:text-red-500 flex items-center justify-center backdrop-blur-sm shadow transition-colors"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
              </button>
            </div>

            {/* Next / Prev Image Chevrons Overlay */}
            {images.length > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
                  }}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 dark:bg-slate-900/80 text-slate-800 dark:text-slate-200 flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
                  }}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/80 dark:bg-slate-900/80 text-slate-800 dark:text-slate-200 flex items-center justify-center shadow opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Strip (Open media 1 to N in modal) */}
          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin">
              {images.map((img: any, idx: number) => (
                <button
                  key={img.id || idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  aria-label={`Open media ${idx + 1} in modal`}
                  className={`relative w-20 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    selectedImageIndex === idx
                      ? "border-primary shadow-sm scale-105"
                      : "border-slate-200 dark:border-slate-800 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img.url}
                    alt={img.altText || `${laptop.title} thumbnail ${idx + 1}`}
                    className="w-full h-full object-contain p-1 bg-white dark:bg-[#07090F]"
                  />
                  <span className="sr-only">Open media {idx + 1} in modal</span>
                </button>
              ))}
            </div>
          )}

          {/* ====================================================================
              LEFT SIDE SPECIFICATIONS TABLE (Directly under Image Gallery!)
             ==================================================================== */}
          <div className="rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="p-4 bg-slate-50 dark:bg-[#07090F] border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <h3 className="font-black text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-primary" />
                <span>Technical Specifications</span>
              </h3>
              <span className="text-[11px] font-mono text-slate-400">SKU: {laptop.sku}</span>
            </div>

            <table className="w-full border-collapse text-xs">
              <tbody>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  <td className="p-3 font-bold text-slate-500 dark:text-slate-400 w-2/5">Brand</td>
                  <td className="p-3 font-bold text-slate-900 dark:text-white">{laptop.brandName}</td>
                </tr>
                <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0B1220]/40">
                  <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Series</td>
                  <td className="p-3 font-medium text-slate-800 dark:text-slate-200">{laptop.modelName}</td>
                </tr>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Model</td>
                  <td className="p-3 font-mono text-slate-800 dark:text-slate-200">{laptop.sku}</td>
                </tr>
                <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0B1220]/40">
                  <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Screen Size</td>
                  <td className="p-3 text-slate-800 dark:text-slate-200">{laptop.displaySizeInches}-inch ({laptop.resolution})</td>
                </tr>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  <td className="p-3 font-bold text-slate-500 dark:text-slate-400">CPU Model</td>
                  <td className="p-3 text-slate-800 dark:text-slate-200">{laptop.processor}</td>
                </tr>
                <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0B1220]/40">
                  <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Processor Generation</td>
                  <td className="p-3 text-slate-800 dark:text-slate-200">{laptop.processor}</td>
                </tr>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  <td className="p-3 font-bold text-slate-500 dark:text-slate-400">RAM Memory Installed Size</td>
                  <td className="p-3 text-slate-800 dark:text-slate-200">{selectedRam}GB {laptop.ramType}</td>
                </tr>
                <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0B1220]/40">
                  <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Hard Disk Description</td>
                  <td className="p-3 text-slate-800 dark:text-slate-200">{selectedSsd >= 1000 ? "1TB" : `${selectedSsd}GB`} {laptop.storageType}</td>
                </tr>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Special Feature</td>
                  <td className="p-3 text-slate-800 dark:text-slate-200">
                    {laptop.touchScreen ? "Touchscreen Display" : laptop.brandName === "Apple" ? "Touch Bar & Retina TrueTone" : "Corporate Magnesium-Alloy Chassis & Spill-Resistant Keyboard"}
                  </td>
                </tr>
                <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0B1220]/40">
                  <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Everyday Use</td>
                  <td className="p-3 text-slate-800 dark:text-slate-200">
                    Work, study, documents, presentations, web browsing and everyday apps.
                  </td>
                </tr>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Multitasking</td>
                  <td className="p-3 text-slate-800 dark:text-slate-200">
                    {selectedRam}GB RAM supports working across documents, browser tabs and everyday apps.
                  </td>
                </tr>
                <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-[#0B1220]/40">
                  <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Storage Benefits</td>
                  <td className="p-3 text-slate-800 dark:text-slate-200">
                    {selectedSsd >= 1000 ? "1TB" : `${selectedSsd}GB`} SSD provides space for work files, presentations and personal documents.
                  </td>
                </tr>
                <tr className="border-b border-slate-100 dark:border-slate-800">
                  <td className="p-3 font-bold text-slate-500 dark:text-slate-400">Compact Workspace</td>
                  <td className="p-3 text-slate-800 dark:text-slate-200">
                    {laptop.displaySizeInches}-inch screen offers a compact workspace for daily use.
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-bold text-slate-500 dark:text-slate-400 align-top">Warranty Note</td>
                  <td className="p-3 text-slate-800 dark:text-slate-200 space-y-1.5">
                    <p>Physical, Liquid, Electrical Damages, Unauthorized repair, and any type of software issue are Not Covered in warranty.</p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      For warranty claims, please write to <strong>sales@neoatom.in</strong> or call <strong>+91 89208 29542</strong>.
                    </p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* =========================================================
            RIGHT COLUMN (6 Cols):
            1. Title
            2. Sale price & Regular price
            3. Tax included. Shipping calculated at checkout.
            4. EMI Information Note
            5. Selling fast! Only 2 left (Urgency flame)
            6. RAM / SSD / Warranty Selectors
            7. Quantity Selector [-] 1 [+]
            8. Add to cart & Buy it now Buttons
            9. Live Chat
            10. Pickup available at Neoatom Biztech Solutions
            11. Use Coupon Code NEO500
            12. 6 Spec Cards (Condition, Processor, RAM, Storage, Display, OS) WITH ICONS
            13. For Placing Your Order Contact Desk
            14. Payment methods • Shop safely with us
            15. Pincode Delivery Date Checker
           ========================================================= */}
        <div className="lg:col-span-6 space-y-4">
          {/* Title */}
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white leading-snug">
              {laptop.title}
            </h1>
          </div>

          {/* Pricing Header: Sale price & Regular price */}
          <div className="space-y-1">
            <div className="flex items-baseline gap-3 flex-wrap">
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">Sale price</span>
              <span className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
                {formatPrice(calculatedPricePaise)}
              </span>
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 ml-2">Regular price</span>
              <span className="text-lg text-slate-400 line-through">
                {formatPrice(calculatedMrpPaise)}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tax included. Shipping calculated at checkout.
            </p>

            {/* Interactive EMI Box like EzyRefurb */}
            <div className="mt-2 flex items-center justify-between p-3 rounded-2xl bg-gradient-to-r from-primary/10 via-amber-500/10 to-emerald-500/10 border border-primary/20 text-xs">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center shrink-0 shadow-sm">
                  <CreditCard className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                    <span>EMI starts at ₹{new Intl.NumberFormat('en-IN').format(Math.round(calculatedPricePaise / 100 / 6))}/month</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-emerald-500 text-white font-bold">
                      0% No Cost
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Available on major credit cards, debit cards &amp; Bajaj Finserv.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEmiModalOpen(true)}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-primary text-primary font-bold text-xs shrink-0 shadow-sm hover:scale-105 transition-all"
              >
                View Plans
              </button>
            </div>
          </div>

          {/* Urgency Badge */}
          {!isSoldOut && (
            <div className="flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-3 py-1.5 rounded-xl border border-amber-200 dark:border-amber-800/40 w-fit">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
              </span>
              <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
              <span>Selling fast! Only {Math.min(laptop.quantity || 2, 2)} left</span>
            </div>
          )}

          {/* Variant Selectors */}
          <div className="space-y-4 pt-1 border-t border-slate-200 dark:border-slate-800">
            {/* 1. RAM */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-bold text-slate-900 dark:text-white">RAM</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {[8, 16, 32].map((ramOption) => {
                  const isSelected = selectedRam === ramOption;
                  return (
                    <button
                      key={ramOption}
                      type="button"
                      onClick={() => setSelectedRam(ramOption)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                        isSelected
                          ? "bg-primary text-white border-primary shadow-sm"
                          : "bg-white dark:bg-[#0E1A33] border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-primary"
                      }`}
                    >
                      {ramOption}GB
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. SSD */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-bold text-slate-900 dark:text-white">SSD</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { size: 256, label: "256GB", soldOut: laptop.storageGb === 1024 },
                  { size: 512, label: "512GB", soldOut: false },
                  { size: 1024, label: "1TB", soldOut: false },
                ].map((ssd) => {
                  const isSelected = selectedSsd === ssd.size;
                  return (
                    <button
                      key={ssd.size}
                      type="button"
                      onClick={() => setSelectedSsd(ssd.size)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all text-left ${
                        isSelected
                          ? "bg-primary text-white border-primary shadow-sm"
                          : "bg-white dark:bg-[#0E1A33] border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-primary"
                      }`}
                    >
                      <div>{ssd.label}</div>
                      {ssd.soldOut && (
                        <div className="text-[9px] text-amber-500 font-normal">
                          Variant sold out or unavailable
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Warranty */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-bold text-slate-900 dark:text-white">Warranty</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedWarranty(6)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                    selectedWarranty === 6
                      ? "bg-primary text-white border-primary shadow-sm"
                      : "bg-white dark:bg-[#0E1A33] border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-primary"
                  }`}
                >
                  6 months warranty
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedWarranty(12)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                    selectedWarranty === 12
                      ? "bg-primary text-white border-primary shadow-sm"
                      : "bg-white dark:bg-[#0E1A33] border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-primary"
                  }`}
                >
                  12 months warranty (+₹1,499)
                </button>
              </div>
            </div>

            {/* 4. Quantity */}
            <div>
              <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">
                Quantity
              </label>
              <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl w-32 bg-white dark:bg-[#0E1A33] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label={`Decrease quantity for ${laptop.title}`}
                  className="px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="flex-1 text-center font-bold text-xs text-slate-900 dark:text-white">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(laptop.quantity || 5, q + 1))}
                  aria-label={`Increase quantity for ${laptop.title}`}
                  className="px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Action CTAs: Add to cart, Buy it now, Live Chat */}
          <div className="space-y-2.5 pt-2">
            <button
              onClick={handleAddToCart}
              disabled={isSoldOut}
              className={`w-full py-3.5 px-6 rounded-2xl font-bold text-sm border-2 transition-all flex items-center justify-center gap-2 ${
                isSoldOut
                  ? "border-slate-300 dark:border-slate-800 text-slate-400 cursor-not-allowed"
                  : "border-primary text-primary hover:bg-primary/10"
              }`}
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Add to cart</span>
            </button>

            <button
              onClick={() => setBuyNowModalOpen(true)}
              disabled={isSoldOut}
              className={`w-full py-4 px-6 rounded-2xl font-bold text-sm shadow-md transition-all ${
                isSoldOut
                  ? "bg-slate-300 dark:bg-slate-800 text-slate-500 cursor-not-allowed"
                  : "bg-primary hover:bg-primary-hover text-white hover:scale-[1.01]"
              }`}
            >
              {isSoldOut ? "Sold Out" : "Buy it now"}
            </button>

            {/* Live Chat WhatsApp Button */}
            <div className="pt-1">
              <a
                href={`https://wa.me/918920829542?text=${encodeURIComponent(
                  `*INQUIRY FOR REFURBISHED LAPTOP*\n💻 *Model:* ${laptop.title}\n⚙️ *Specs:* ${selectedRam}GB RAM | ${selectedSsd >= 1000 ? "1TB" : `${selectedSsd}GB`} SSD | Grade ${selectedGrade} | ${selectedWarranty}M Warranty\n💰 *Price:* ${formatPrice(calculatedPricePaise)}\n📸 *Laptop Photos & Details:* https://biztechsolutions.in/products/${laptop.slug}\n\nHello Neoatom Biztech team, please share live unboxing photos of this unit and let me know when we can do a quick WhatsApp video call to inspect it.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition-all active:scale-98"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chat on WhatsApp / Request Photos &amp; Video Call</span>
              </a>
            </div>
          </div>

          {/* Store Pickup Notice */}
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 text-xs space-y-1">
            <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
              <Check className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>Pickup available at Neoatom Biztech Solutions</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 pl-6">
              Usually ready in 24 hours
            </p>
            <div className="pl-6 pt-1">
              <button
                onClick={() => setShowStoreInfo(!showStoreInfo)}
                className="text-xs text-primary font-bold hover:underline inline-flex items-center gap-1"
              >
                <span>View store information</span>
                <span className="text-[10px]">{showStoreInfo ? "▲" : "▼"}</span>
              </button>

              {showStoreInfo && (
                <div className="mt-2 p-3 rounded-xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-700 space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                  <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    <span>Neoatom Biztech Solutions Private Limited</span>
                  </p>
                  <p>B24 Deepali Building, 92 Nehru Place, New Delhi - 110019</p>
                  <p className="flex items-center gap-2 pt-1 text-slate-500">
                    <span>Mon - Sat: 10:30 AM – 8:00 PM</span>
                    <span>•</span>
                    <span>Phone: +91 89208 29542</span>
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Coupon Code Banner */}
          <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20 text-center text-xs font-bold text-primary">
            ✨ Use Coupon Code <strong>NEO500</strong> to Get Flat ₹500 off on Your Prepaid Order. ✨
          </div>

          {/* ====================================================================
              6 CUSTOM SPEC CARDS WITH ICONS (Exact Reference Match!)
             ==================================================================== */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
            {/* Condition */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm text-center flex flex-col items-center justify-center hover:-translate-y-1 transition-transform">
              <img
                src="/images/specs/condition.png"
                alt="Condition"
                className="w-12 h-12 mb-2 object-contain"
              />
              <h3 className="font-bold text-xs text-slate-900 dark:text-white">Condition</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">Refurbished</p>
            </div>

            {/* Processor */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm text-center flex flex-col items-center justify-center hover:-translate-y-1 transition-transform">
              <img
                src="/images/specs/processor.png"
                alt="Processor"
                className="w-12 h-12 mb-2 object-contain"
              />
              <h3 className="font-bold text-xs text-slate-900 dark:text-white">Processor</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate max-w-full">
                {laptop.processor}
              </p>
            </div>

            {/* RAM */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm text-center flex flex-col items-center justify-center hover:-translate-y-1 transition-transform">
              <img
                src="/images/specs/memory.png"
                alt="RAM"
                className="w-12 h-12 mb-2 object-contain"
              />
              <h3 className="font-bold text-xs text-slate-900 dark:text-white">RAM</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-bold text-primary">
                {selectedRam}GB
              </p>
            </div>

            {/* Storage */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm text-center flex flex-col items-center justify-center hover:-translate-y-1 transition-transform">
              <img
                src="/images/specs/database.png"
                alt="Storage"
                className="w-12 h-12 mb-2 object-contain"
              />
              <h3 className="font-bold text-xs text-slate-900 dark:text-white">Storage</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 font-bold text-primary">
                {selectedSsd >= 1000 ? "1TB SSD" : `${selectedSsd}GB SSD`}
              </p>
            </div>

            {/* Display */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm text-center flex flex-col items-center justify-center hover:-translate-y-1 transition-transform">
              <img
                src="/images/specs/screen.png"
                alt="Display"
                className="w-12 h-12 mb-2 object-contain"
              />
              <h3 className="font-bold text-xs text-slate-900 dark:text-white">Display</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                {laptop.displaySizeInches} Inch
              </p>
            </div>

            {/* Operating System */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm text-center flex flex-col items-center justify-center hover:-translate-y-1 transition-transform">
              <img
                src="/images/specs/os.png"
                alt="Operating System"
                className="w-12 h-12 mb-2 object-contain"
              />
              <h3 className="font-bold text-xs text-slate-900 dark:text-white">Operating System</h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate max-w-full">
                {laptop.os}
              </p>
            </div>
          </div>

          {/* For Placing Your Order Contact Desk */}
          <div className="p-4 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 text-xs space-y-1 shadow-sm">
            <h4 className="font-black text-slate-900 dark:text-white text-sm mb-1">
              For Placing Your Order Please Contact us on
            </h4>
            <p className="text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary shrink-0" />
              <span><strong>Contact:</strong> <a href="tel:+918920829542" className="text-primary hover:underline font-bold">8920829542</a></span>
            </p>
            <p className="text-slate-700 dark:text-slate-300 flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary shrink-0" />
              <span><strong>Email:</strong> <a href="mailto:sales@neoatom.in" className="text-primary hover:underline font-bold">sales@neoatom.in</a></span>
            </p>
          </div>

          {/* Payment Methods • Shop safely with us */}
          <div className="pt-2 text-center text-xs text-slate-400 border-t border-slate-200 dark:border-slate-800">
            <p className="font-bold text-slate-700 dark:text-slate-300 mb-2 flex items-center justify-center gap-1.5">
              <CreditCard className="w-4 h-4 text-emerald-500" />
              <span>Payment methods • Shop safely with us</span>
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-mono">
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">UPI</span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">Visa</span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">Mastercard</span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">RuPay</span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">NetBanking</span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold">Cash on Delivery</span>
            </div>
          </div>

          {/* Delivery Pincode Date Checker */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-primary" />
              <span>Estimate Delivery Date & Pincode Serviceability</span>
            </h4>
            <form onSubmit={checkPincode} className="flex gap-2">
              <input
                type="text"
                placeholder="Enter 6-digit delivery PIN code..."
                value={pincode}
                maxLength={6}
                onChange={(e) => setPincode(e.target.value)}
                className="flex-1 px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#07090F] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary font-mono"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-700 hover:bg-primary text-white text-xs font-bold transition-colors shrink-0"
              >
                Check Date
              </button>
            </form>

            {pincodeStatus && (
              <div className="mt-2.5 pt-2.5 border-t border-slate-200 dark:border-slate-800 text-xs">
                {pincodeStatus.success ? (
                  <div>
                    <p className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{pincodeStatus.estimate}</span>
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{pincodeStatus.timeline}</p>
                  </div>
                ) : (
                  <p className="text-red-500 font-semibold">{pincodeStatus.timeline}</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* =========================================================================
          FULL-WIDTH BELOW-THE-FOLD SECTIONS (MATCHING REFERENCE STORE)
         ========================================================================= */}

      {/* 1. Explore More Navigation Cards */}
      <div className="mt-16 pt-10 border-t border-slate-200 dark:border-slate-800">
        <h3 className="text-2xl font-black text-slate-900 dark:text-white mb-5">
          Explore More
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          <Link
            href="/blogs/latest-blogs"
            className="p-4 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 hover:border-primary text-sm font-bold text-slate-800 dark:text-slate-200 transition-all flex items-center gap-2.5 shadow-sm"
          >
            <span className="text-lg">📖</span>
            <span>Refurbished Laptop Buying Guide</span>
          </Link>

          <Link
            href="/about"
            className="p-4 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 hover:border-primary text-sm font-bold text-slate-800 dark:text-slate-200 transition-all flex items-center gap-2.5 shadow-sm"
          >
            <span className="text-lg">🔧</span>
            <span>How We Certify Every Laptop</span>
          </Link>

          <Link
            href="/faq"
            className="p-4 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 hover:border-primary text-sm font-bold text-slate-800 dark:text-slate-200 transition-all flex items-center gap-2.5 shadow-sm"
          >
            <span className="text-lg">🛡️</span>
            <span>Why Buy Certified Refurbished?</span>
          </Link>

          <Link
            href="/contact"
            className="p-4 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 hover:border-primary text-sm font-bold text-slate-800 dark:text-slate-200 transition-all flex items-center gap-2.5 shadow-sm"
          >
            <span className="text-lg">📍</span>
            <span>Refurbished Laptops in Delhi (Nehru Place)</span>
          </Link>

          <Link
            href="/faq"
            className="p-4 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 hover:border-primary text-sm font-bold text-slate-800 dark:text-slate-200 transition-all flex items-center gap-2.5 shadow-sm"
          >
            <span className="text-lg">❓</span>
            <span>Frequently Asked Questions</span>
          </Link>

          <Link
            href="/collections/laptops"
            className="p-4 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 hover:border-primary text-sm font-bold text-slate-800 dark:text-slate-200 transition-all flex items-center gap-2.5 shadow-sm"
          >
            <span className="text-lg">💻</span>
            <span>All Refurbished Laptops</span>
          </Link>
        </div>
      </div>

      {/* 2. EXPLORE IN DETAIL / More about this laptop */}
      <section className="mt-16 pt-10 border-t border-slate-200 dark:border-slate-800">
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-wider text-primary">EXPLORE IN DETAIL</p>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
            More about this laptop
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            A closer look at the design and everyday experience.
          </p>
        </div>

        <div className="rounded-3xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
          {/* Big Editorial Shot */}
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-slate-900 overflow-hidden">
            <img
              src={currentImage}
              alt={`${laptop.title} refurbished laptop`}
              className="w-full h-full object-cover object-center opacity-90 hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/20 px-2.5 py-0.5 rounded-full border border-primary/30">
                Premium Refurbished Experience
              </span>
              <h3 className="text-xl sm:text-3xl font-black mt-2">
                {laptop.modelName} | Built for your everyday projects
              </h3>
              <p className="text-xs sm:text-sm text-slate-200 max-w-2xl mt-1">
                Bring work, study and everyday projects together with the refurbished {laptop.title}. Choose {selectedRam}GB RAM with {selectedSsd >= 1000 ? "1TB" : `${selectedSsd}GB`} SSD storage to suit your setup.
              </p>
            </div>
          </div>

          {/* 3 Bento Highlights */}
          <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800">
              <Cpu className="w-6 h-6 text-primary mb-3" />
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1.5">Reliable Performance</h4>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                Powered by the {laptop.processor} processor and {selectedRam}GB RAM, easily multitasking across heavy browser workflows, documents, code compiling, and creative work.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800">
              <Monitor className="w-6 h-6 text-accent mb-3" />
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1.5">Vibrant Display Precision</h4>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                Crisp {laptop.displaySizeInches}-inch panel ({laptop.resolution}) certified for zero dead pixels, wide viewing angles, and comfortable anti-glare viewing for all-day focus.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800">
              <Battery className="w-6 h-6 text-emerald-500 mb-3" />
              <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-1.5">Verified Battery Health</h4>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                Every unit is benchmarked through hardware cycle tests guaranteeing {laptop.batteryHealthPercent}%+ battery retention and average ~{laptop.batteryBackupHours} hours runtime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Product-Specific FAQ Accordion */}
      <div className="mt-16 pt-10 border-t border-slate-200 dark:border-slate-800 max-w-4xl">
        <div className="text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Got Questions?
          </span>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
            Questions About This Product?
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Everything you need to know about warranty, replacement, and delivery for this device.
          </p>
        </div>

        <div className="space-y-3">
          {[
            {
              q: "Does it come with a warranty?",
              a: `Yes! Every refurbished laptop from Neoatom Biztech Solutions includes a standard 6-month hardware warranty (extendable to 12 months). Our warranty covers motherboard, internal hardware, display, and components. If anything goes wrong, contact us at ${tokens.brand.email} or call ${tokens.brand.phone}.`,
            },
            {
              q: "What happens if I don't like it or find any issue?",
              a: "We offer a 7-day replacement policy. If you find any technical defect or mismatch with the specifications, notify us within 7 days of delivery and we will arrange an exchange or full refund.",
            },
            {
              q: "How fast is shipping to my location?",
              a: "We ship pan-India via express insured couriers (Delhivery, Blue Dart). Orders within Delhi-NCR typically arrive in 1–2 business days. Metro cities take 2–3 days, and rest of India 4–5 days. Free express shipping on all orders.",
            },
            {
              q: "What's the return and replacement policy?",
              a: "You get a 7-day window from the delivery timestamp. For genuine defects or mismatches, we provide doorstep replacement or full refund to your original payment method (or bank transfer for COD orders).",
            },
            {
              q: "Can I inspect the laptop in person before buying?",
              a: "Yes! You can book a free 1-on-1 Live Video Demo with our technician to inspect the exact laptop on camera, or visit our retail store at B24 Deepali Building, 92 Nehru Place, New Delhi.",
            },
          ].map((item, idx) => (
            <details
              key={idx}
              className="group border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-[#0E1A33] overflow-hidden shadow-sm"
            >
              <summary className="p-4 font-bold text-xs sm:text-sm text-slate-900 dark:text-white cursor-pointer list-none flex items-center justify-between hover:text-primary transition-colors">
                <span>{item.q}</span>
                <span className="text-primary font-mono group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="px-4 pb-4 pt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>

      {/* ================= MOBILE STICKY ACTION BAR ================= */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#07090F]/95 border-t border-slate-200 dark:border-slate-800 p-3 sm:hidden flex items-center justify-between gap-3 shadow-2xl backdrop-blur-md">
        <div className="flex items-center gap-2.5 min-w-0">
          <img src={currentImage} alt={laptop.title} className="w-10 h-10 rounded-lg object-cover border border-slate-200 dark:border-slate-800 shrink-0" />
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{laptop.modelName}</p>
            <p className="text-xs font-black text-primary">{formatPrice(calculatedPricePaise)}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleAddToCart}
            disabled={isSoldOut}
            className="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs"
          >
            Cart
          </button>
          <button
            onClick={handleBuyNow}
            disabled={isSoldOut}
            className="px-4 py-2 rounded-xl bg-primary text-white font-bold text-xs shadow-md"
          >
            Buy Now
          </button>
        </div>
      </div>

      {/* ================= FULL-SCREEN MEDIA LIGHTBOX MODAL ================= */}
      {mediaModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4">
          <button
            onClick={() => setMediaModalOpen(false)}
            aria-label="Close modal"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="relative max-w-4xl max-h-[80vh] flex items-center justify-center">
            <img
              src={images[selectedImageIndex]?.url}
              alt={laptop.title}
              className="max-h-[75vh] max-w-full object-contain rounded-2xl shadow-2xl"
            />

            {images.length > 1 && (
              <>
                <button
                  onClick={() => setSelectedImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))}
                  className="absolute left-4 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition-colors"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={() => setSelectedImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1))}
                  className="absolute right-4 w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 text-white flex items-center justify-center transition-colors"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          <p className="text-white text-xs mt-4 font-mono">
            {selectedImageIndex + 1} / {images.length} • {laptop.title}
          </p>
        </div>
      )}

      {/* Buy It Now Modal */}
      <BuyNowModal
        isOpen={buyNowModalOpen}
        onClose={() => setBuyNowModalOpen(false)}
        laptop={{
          id: laptop.id,
          title: `${laptop.modelName} (${selectedRam}GB RAM / ${selectedSsd >= 1000 ? "1TB" : `${selectedSsd}GB`} SSD)`,
          modelName: laptop.modelName,
          slug: laptop.slug,
          brandName: laptop.brandName,
          mrpPaise: calculatedMrpPaise,
          sellingPricePaise: calculatedPricePaise,
          grade: selectedGrade,
          warrantyMonths: selectedWarranty,
          imageUrl: currentImage,
          processor: laptop.processor,
          ramGb: selectedRam,
          storageGb: selectedSsd,
        }}
      />

      {/* EMI Options Modal */}
      <EmiModal
        isOpen={emiModalOpen}
        onClose={() => setEmiModalOpen(false)}
        priceRupees={calculatedPricePaise / 100}
        productTitle={`${laptop.title} (${selectedRam}GB RAM / ${selectedSsd >= 1000 ? "1TB" : `${selectedSsd}GB`} SSD)`}
      />
    </div>
  );
}
