"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Laptop,
  CheckCircle2,
  Tag,
  Truck,
  Zap,
  Lock,
  PhoneCall,
  Mail,
  MessageCircle,
  Search,
  CalendarCheck,
  HandCoins,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Building2,
  ShieldCheck,
  Clock,
  HelpCircle,
} from "lucide-react";
import { tokens } from "@/styles/tokens";

export default function SellToUsPage() {
  const [brand, setBrand] = useState("Dell");
  const [modelName, setModelName] = useState("");
  const [ageMonths, setAgeMonths] = useState(24);
  const [conditionGrade, setConditionGrade] = useState("Good");
  const [processor, setProcessor] = useState("Core i5 8th Gen");
  const [ramGb, setRamGb] = useState(8);
  const [storageGb, setStorageGb] = useState(256);
  const [hasOriginalCharger, setHasOriginalCharger] = useState(true);
  const [hasOriginalBox, setHasOriginalBox] = useState(false);
  const [physicalDefects, setPhysicalDefects] = useState("");
  const [expectedPrice, setExpectedPrice] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [pickupCity, setPickupCity] = useState("New Delhi");
  const [pickupPincode, setPickupPincode] = useState("110019");
  const [notes, setNotes] = useState("");
  const [consentGiven, setConsentGiven] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // FAQ Accordion state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Quick instant estimate calculation
  const getEstimatedRange = () => {
    let base = 12000;
    if (brand === "Apple") base = 26000;
    else if (brand === "Dell" || brand === "Lenovo") base = 14500;
    else if (brand === "HP") base = 13500;

    if (ramGb >= 16) base += 2500;
    if (ramGb >= 32) base += 2500;
    if (storageGb >= 512) base += 2000;
    if (storageGb >= 1024) base += 2500;
    if (conditionGrade === "Like New") base += 4000;
    else if (conditionGrade === "Good") base += 1500;
    else if (conditionGrade === "Needs Repair") base -= 5000;
    if (hasOriginalCharger) base += 1000;
    if (hasOriginalBox) base += 500;

    const min = Math.max(5000, base - 2500);
    const max = base + 3500;
    return {
      minStr: `₹${min.toLocaleString("en-IN")}`,
      maxStr: `₹${max.toLocaleString("en-IN")}`,
      formatted: `₹${min.toLocaleString("en-IN")} – ₹${max.toLocaleString("en-IN")}`,
    };
  };

  const estimated = getEstimatedRange();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/sell-requests/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brand,
          modelName: modelName || `${brand} Laptop`,
          ageMonths: Number(ageMonths),
          conditionGrade,
          processor: processor || "Intel Core i5",
          ramGb: Number(ramGb),
          storageGb: Number(storageGb),
          hasOriginalCharger,
          hasOriginalBox,
          physicalDefects,
          expectedPrice: expectedPrice ? Number(expectedPrice) : undefined,
          customerName,
          customerPhone,
          customerEmail,
          pickupCity,
          pickupPincode,
          notes,
          consentGiven,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitted(true);
      } else {
        alert(data.error || "Submission failed. Please check your fields.");
      }
    } catch {
      alert("Network error submitting valuation request.");
    } finally {
      setSubmitting(false);
    }
  };

  const faqs = [
    {
      q: "How is my laptop's valuation calculated?",
      a: "Our Nehru Place valuation desk evaluates your laptop using real-time market data based on brand, exact processor generation, RAM capacity, SSD health, battery cycle counts, and cosmetic grade (scratches, dents, screen condition).",
    },
    {
      q: "How does doorstep inspection and pickup work?",
      a: "Once you submit your specifications, our technical team confirms your quote via WhatsApp or Call within 24 hours. We then schedule a certified courier or agent pickup directly from your home or office across Delhi-NCR and major metro cities.",
    },
    {
      q: "Is my personal data completely secure before I sell?",
      a: "Yes. Every laptop acquired by Neoatom Biztech Solutions undergoes certified military-grade data wiping (NIST 800-88 compliance) ensuring complete erasure of all personal files, operating systems, and saved passwords.",
    },
    {
      q: "Do you buy laptops that have broken hinges, battery faults, or don't turn on?",
      a: "Yes, we accept laptops in 'Needs Repair' condition. While the valuation is adjusted based on salvageable parts (such as RAM, SSD, or motherboard components), you still receive fair compensation without the hassle of local repairs.",
    },
  ];

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center animate-in fade-in duration-300">
        <div className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center mb-6 shadow-md">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <span className="text-xs font-bold uppercase tracking-widest text-[#23a746]">
          Request Received
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mt-2">
          Thank You, {customerName}!
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">
          Your laptop details for <strong>{brand} {modelName || "Laptop"}</strong> have been successfully submitted to our Nehru Place valuation desk. Our appraiser will inspect your specs and send a finalized offer to WhatsApp ({customerPhone}) within 24 hours.
        </p>

        <div className="mt-8 p-6 rounded-3xl bg-slate-50 dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 text-center shadow-sm">
          <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Estimated Buyback Valuation</p>
          <p className="text-2xl sm:text-3xl font-black text-[#23a746] mt-1 font-mono">
            {estimated.formatted}
          </p>
          <p className="text-[11px] text-slate-400 mt-2">
            *Final valuation confirmed upon free doorstep physical verification.
          </p>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/laptops"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#23a746] hover:bg-[#1e7b3a] text-white font-bold text-xs shadow-lg transition-transform hover:-translate-y-0.5"
          >
            <span>Explore Certified Laptops</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            onClick={() => setSubmitted(false)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs transition-colors"
          >
            Sell Another Device
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#070D18] text-slate-800 dark:text-slate-200 transition-colors">
      {/* 1. Breadcrumbs Strip */}
      <div className="border-b border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-[#0B1220]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-primary flex items-center gap-1">
            <span>Home</span>
          </Link>
          <span className="text-slate-400">/</span>
          <span className="font-semibold text-slate-800 dark:text-slate-200">Sell To Us</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
        {/* 2. Hero Section: Image with Text (ezyrefurb style) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-[#23a746] text-xs font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Instant Buyback &amp; Trade-In Desk</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-none">
              Sell To Us
            </h1>

            <div className="space-y-3">
              <p className="text-xl sm:text-2xl font-bold text-[#1e7b3a] dark:text-[#23a746]">
                Big savings, zero stress!
              </p>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                Connect with our trade-in and valuation experts for customized buyback solutions tailored to your individual or business needs. Upfront quote, free doorstep pickup, and instant bank or UPI transfer.
              </p>
            </div>

            {/* Trust feature pills */}
            <div className="pt-2 flex flex-wrap gap-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#0E1A33] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-[#23a746]" />
                <span>Best Price Guarantee</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#0E1A33] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800">
                <Truck className="w-4 h-4 text-blue-500" />
                <span>Pan-India Free Pickup</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#0E1A33] px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-800">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Certified Data Wipe</span>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <a
                href="#valuation-form"
                className="px-8 py-3.5 rounded-full bg-[#23a746] hover:bg-[#1e7b3a] text-white font-bold text-xs shadow-lg transition-transform hover:-translate-y-0.5 inline-flex items-center gap-2"
              >
                <span>Get Instant Valuation</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/919217177035?text=Hi%20Neoatom%20Biztech,%20I%20want%20to%20sell%20my%20laptop"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-emerald-500/10 hover:bg-emerald-500/20 text-[#23a746] border border-emerald-500/30 font-bold text-xs transition-colors inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Hero Image (Real Laptop Image from ezyrefurb) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-lg flex items-center justify-center">
              <div className="relative w-full aspect-[4/3] max-w-md sm:max-w-lg">
                <Image
                  src="/images/sell-to-us/laptop-hero.png"
                  alt="Sell Used Laptop to Neoatom Biztech Solutions"
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                  priority
                />
              </div>

              {/* Floating Reassurance Badge */}
              <div className="absolute -bottom-4 right-2 sm:right-6 bg-white dark:bg-[#0E1A33] border-2 border-[#23a746] rounded-2xl p-3 shadow-xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-3 duration-500">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-[#23a746] flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Instant Cash Offer</p>
                  <p className="text-sm font-black text-slate-900 dark:text-white font-mono">Up to ₹45,000+</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Section: Why Sell Your Used Laptop to Neoatom Biztech Solutions? */}
        <section className="p-8 sm:p-12 rounded-3xl bg-[#f2fff4] dark:bg-[#081a10] border border-emerald-200 dark:border-emerald-900/50 shadow-sm text-center">
          <h2 className="text-2xl sm:text-4xl font-black text-[#1e7b3a] dark:text-white mb-8 tracking-tight">
            Why Sell Your Used Laptop to <span className="text-[#23a746]">Neoatom Biztech Solutions?</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {/* Feature 1 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1A33] border-2 border-[#23a746] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg group">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#23a746] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Tag className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2">
                Best Price Guarantee
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Get a quick and fair quote based on your laptop&apos;s condition, age, and specifications.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1A33] border-2 border-[#23a746] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg group">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#23a746] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2">
                Fast Doorstep Pickup
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                We collect your device within 24–48 hours from your preferred location across Delhi-NCR &amp; India.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1A33] border-2 border-[#23a746] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg group">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#23a746] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2">
                Instant Online Payment
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Receive secure online payment immediately after pickup and hardware verification.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1A33] border-2 border-[#23a746] shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg group">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#23a746] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Lock className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2">
                Safe &amp; Transparent Process
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                No hidden charges, no complicated terms—just a smooth and trustworthy selling experience.
              </p>
            </div>
          </div>
        </section>

        {/* 4. Section: Contact Pillars ("Sell Your Laptops, PC") */}
        <section className="text-center space-y-8">
          <div>
            <h2 className="text-3xl sm:text-4xl font-black text-[#2e7d32] dark:text-white tracking-tight">
              Sell Your Laptops, PC
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
              Get the best value for your used devices. We make selling simple, fast, and secure with instant payments and free shipping.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* Card 1: Call Us */}
            <div className="p-8 rounded-3xl bg-white dark:bg-[#0E1A33] border-l-4 border-[#4caf50] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#4caf50] to-[#2e7d32] text-white flex items-center justify-center mb-4 shadow-md shadow-emerald-500/20">
                <PhoneCall className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-[#2e7d32] dark:text-emerald-400 mb-1">
                Call Us
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-mono mb-6">
                {tokens.brand.phone}
              </p>
              <a
                href={`tel:${tokens.brand.phone}`}
                className="mt-auto px-6 py-2.5 rounded-full bg-gradient-to-r from-[#4caf50] to-[#2e7d32] hover:from-[#2e7d32] hover:to-[#1b5e20] text-white font-bold text-xs shadow-md transition-all hover:scale-105"
              >
                Call Now
              </a>
            </div>

            {/* Card 2: Email Us */}
            <div className="p-8 rounded-3xl bg-white dark:bg-[#0E1A33] border-l-4 border-[#4caf50] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#4caf50] to-[#2e7d32] text-white flex items-center justify-center mb-4 shadow-md shadow-emerald-500/20">
                <Mail className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-[#2e7d32] dark:text-emerald-400 mb-1">
                Email Us
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-6 truncate max-w-full">
                {tokens.brand.email}
              </p>
              <a
                href={`mailto:${tokens.brand.email}?subject=Sell%20Used%20Laptop%20Valuation`}
                className="mt-auto px-6 py-2.5 rounded-full bg-gradient-to-r from-[#4caf50] to-[#2e7d32] hover:from-[#2e7d32] hover:to-[#1b5e20] text-white font-bold text-xs shadow-md transition-all hover:scale-105"
              >
                Send Email
              </a>
            </div>

            {/* Card 3: WhatsApp */}
            <div className="p-8 rounded-3xl bg-white dark:bg-[#0E1A33] border-l-4 border-[#4caf50] shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#4caf50] to-[#2e7d32] text-white flex items-center justify-center mb-4 shadow-md shadow-emerald-500/20">
                <MessageCircle className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-[#2e7d32] dark:text-emerald-400 mb-1">
                WhatsApp
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mb-6">
                Quick chat support
              </p>
              <a
                href={`https://wa.me/919217177035?text=${encodeURIComponent("Hi Neoatom Biztech Solutions, I want to sell my used laptop. Please share the valuation details.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto px-6 py-2.5 rounded-full bg-gradient-to-r from-[#4caf50] to-[#2e7d32] hover:from-[#2e7d32] hover:to-[#1b5e20] text-white font-bold text-xs shadow-md transition-all hover:scale-105"
              >
                Message Us
              </a>
            </div>
          </div>
        </section>

        {/* 5. Section: How It Works – Only 3 Easy Steps */}
        <section className="p-8 sm:p-12 rounded-3xl bg-[#f6f6f6] dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 text-center">
          <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white mb-8 tracking-tight">
            How It Works – <span className="text-slate-500 dark:text-slate-400">Only 3 Easy Steps</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto text-left">
            {/* Step 1 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center mb-4">
                <Search className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold text-[#23a746] uppercase tracking-wider">Step 01</span>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mt-1 mb-2">
                Check Price
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Enter your laptop details below to receive an instant upfront estimate.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center mb-4">
                <CalendarCheck className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold text-[#23a746] uppercase tracking-wider">Step 02</span>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mt-1 mb-2">
                Book Pickup
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Select a date and time that suits you best for doorstep courier collection.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm hover:-translate-y-1 transition-all">
              <div className="w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 flex items-center justify-center mb-4">
                <HandCoins className="w-6 h-6" />
              </div>
              <span className="text-[10px] font-bold text-[#23a746] uppercase tracking-wider">Step 03</span>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mt-1 mb-2">
                Get Paid Instantly
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Receive your payment online via UPI or bank transfer as soon as the pickup is completed.
              </p>
            </div>
          </div>
        </section>

        {/* 6. Section: Get a Quote (Interactive Form with Workspace Photography side image & Live Meter) */}
        <section id="valuation-form" className="scroll-mt-12 space-y-6">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Get a Quote
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              We&apos;re available 24/7 to assist. Just let us know your laptop details and our Nehru Place engineers will provide the best offer.
            </p>
          </div>

          {/* Visual Workspace Banner (from ezyrefurb unsplash media) */}
          <div className="relative w-full h-44 sm:h-56 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md">
            <Image
              src="/images/sell-to-us/workspace.webp"
              alt="Professional IT Workspace"
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover brightness-75"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent flex items-center px-6 sm:px-12">
              <div className="max-w-md text-white space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#23a746]">
                  Doorstep Verification
                </span>
                <h3 className="text-xl sm:text-2xl font-black">
                  Turn Your Idle Laptop Into Instant Liquid Capital
                </h3>
                <p className="text-xs text-slate-200">
                  Fast diagnostic inspection with immediate payment directly to your account.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Columns: Form */}
            <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-5 text-xs">
                <div className="border-b border-slate-100 dark:border-slate-800 pb-3">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    1. Device Specifications &amp; Condition
                  </h3>
                  <p className="text-[11px] text-slate-400">
                    Accurate details ensure the most accurate buyback valuation.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Brand */}
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Brand *
                    </label>
                    <select
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746] cursor-pointer"
                    >
                      <option value="Dell" className="dark:bg-slate-900">Dell</option>
                      <option value="Lenovo" className="dark:bg-slate-900">Lenovo</option>
                      <option value="HP" className="dark:bg-slate-900">HP</option>
                      <option value="Apple" className="dark:bg-slate-900">Apple</option>
                      <option value="Asus" className="dark:bg-slate-900">Asus</option>
                      <option value="Acer" className="dark:bg-slate-900">Acer</option>
                    </select>
                  </div>

                  {/* Model Name */}
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Model Name / Series *
                    </label>
                    <input
                      type="text"
                      required
                      value={modelName}
                      onChange={(e) => setModelName(e.target.value)}
                      placeholder="e.g. ThinkPad T480, Latitude 7490, MacBook Pro"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746]"
                    />
                  </div>

                  {/* Processor */}
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Processor *
                    </label>
                    <input
                      type="text"
                      required
                      value={processor}
                      onChange={(e) => setProcessor(e.target.value)}
                      placeholder="e.g. Intel Core i5 8th Gen, Ryzen 5, Apple M1"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746]"
                    />
                  </div>

                  {/* RAM */}
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      RAM Size *
                    </label>
                    <select
                      value={ramGb}
                      onChange={(e) => setRamGb(Number(e.target.value))}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746] cursor-pointer"
                    >
                      <option value={4} className="dark:bg-slate-900">4 GB</option>
                      <option value={8} className="dark:bg-slate-900">8 GB</option>
                      <option value={16} className="dark:bg-slate-900">16 GB</option>
                      <option value={32} className="dark:bg-slate-900">32 GB</option>
                      <option value={64} className="dark:bg-slate-900">64 GB</option>
                    </select>
                  </div>

                  {/* Storage */}
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Storage (SSD / HDD) *
                    </label>
                    <select
                      value={storageGb}
                      onChange={(e) => setStorageGb(Number(e.target.value))}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746] cursor-pointer"
                    >
                      <option value={128} className="dark:bg-slate-900">128 GB SSD</option>
                      <option value={256} className="dark:bg-slate-900">256 GB SSD</option>
                      <option value={512} className="dark:bg-slate-900">512 GB SSD</option>
                      <option value={1024} className="dark:bg-slate-900">1 TB SSD / HDD</option>
                    </select>
                  </div>

                  {/* Physical Condition */}
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Physical Condition *
                    </label>
                    <select
                      value={conditionGrade}
                      onChange={(e) => setConditionGrade(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746] cursor-pointer"
                    >
                      <option value="Like New" className="dark:bg-slate-900">Like New (Flawless, no scratches)</option>
                      <option value="Good" className="dark:bg-slate-900">Good (Minor normal signs of use)</option>
                      <option value="Fair" className="dark:bg-slate-900">Fair (Visible scratches or wear)</option>
                      <option value="Needs Repair" className="dark:bg-slate-900">Needs Repair / Hardware Faults</option>
                    </select>
                  </div>
                </div>

                {/* Accessories Checkboxes */}
                <div className="flex flex-wrap gap-6 pt-1">
                  <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-700 dark:text-slate-300">
                    <input
                      type="checkbox"
                      checked={hasOriginalCharger}
                      onChange={(e) => setHasOriginalCharger(e.target.checked)}
                      className="w-4 h-4 rounded text-[#23a746] focus:ring-[#23a746]"
                    />
                    <span>Includes Original Working Charger</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-700 dark:text-slate-300">
                    <input
                      type="checkbox"
                      checked={hasOriginalBox}
                      onChange={(e) => setHasOriginalBox(e.target.checked)}
                      className="w-4 h-4 rounded text-[#23a746] focus:ring-[#23a746]"
                    />
                    <span>Includes Original Box / Invoice</span>
                  </label>
                </div>

                {/* Contact Information */}
                <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">
                    2. Your Contact &amp; Pickup Address
                  </h3>
                  <p className="text-[11px] text-slate-400 mb-4">
                    Our team will contact you directly on WhatsApp / Phone with the finalized offer.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g. Amit Sharma"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746]"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                        WhatsApp / Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        pattern="[6-9][0-9]{9}"
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746]"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={customerEmail}
                        onChange={(e) => setCustomerEmail(e.target.value)}
                        placeholder="name@example.com"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746]"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Pickup City *
                      </label>
                      <input
                        type="text"
                        required
                        value={pickupCity}
                        onChange={(e) => setPickupCity(e.target.value)}
                        placeholder="e.g. New Delhi, Noida, Gurgaon"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746]"
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Expected Price (₹ Optional)
                    </label>
                    <input
                      type="number"
                      value={expectedPrice}
                      onChange={(e) => setExpectedPrice(e.target.value)}
                      placeholder="e.g. 18000"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746]"
                    />
                  </div>
                </div>

                {/* Consent */}
                <div className="pt-2">
                  <label className="flex items-start gap-2 cursor-pointer text-[11px] text-slate-500">
                    <input
                      type="checkbox"
                      checked={consentGiven}
                      onChange={(e) => setConsentGiven(e.target.checked)}
                      className="w-4 h-4 rounded text-[#23a746] mt-0.5"
                    />
                    <span>
                      I confirm this device is my lawful personal property and consent to receive an official buyback quote on WhatsApp &amp; Email.
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={submitting || !consentGiven}
                  className="w-full py-4 rounded-2xl bg-[#23a746] hover:bg-[#1e7b3a] disabled:opacity-60 text-white font-bold text-sm shadow-md transition-all hover:shadow-lg"
                >
                  {submitting ? "Submitting for Technical Valuation..." : "Submit for Free Valuation"}
                </button>
              </form>
            </div>

            {/* Right 5 Columns: Dynamic Live Valuation Estimator */}
            <div className="lg:col-span-5 space-y-6">
              {/* Dynamic Meter */}
              <div className="p-6 sm:p-8 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#23a746]">
                    Real-Time Valuation
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#23a746]/20 text-[#23a746]">
                    Live Estimate
                  </span>
                </div>

                <h3 className="text-xl font-bold">
                  Estimated Trade-In Range
                </h3>

                <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 font-mono text-center">
                  <span className="text-3xl sm:text-4xl font-black text-[#23a746]">
                    {estimated.formatted}
                  </span>
                  <span className="block text-[10px] text-slate-400 mt-1">
                    Based on: {brand} • {ramGb}GB • {storageGb}GB • {conditionGrade}
                  </span>
                </div>

                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#23a746]" />
                    <span>Free Doorstep Pickup across Delhi-NCR &amp; Pan-India</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#23a746]" />
                    <span>Immediate bank transfer / UPI on verification</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#23a746]" />
                    <span>NIST 800-88 compliant certified data wiping</span>
                  </li>
                </ul>

                <a
                  href={`https://wa.me/919217177035?text=${encodeURIComponent(`Hi, I'm checking trade-in for my ${brand} laptop (${ramGb}GB RAM, ${storageGb}GB SSD, ${conditionGrade}). Estimated: ${estimated.formatted}. Please share pickup schedule.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Lock In Quote on WhatsApp</span>
                </a>
              </div>

              {/* Physical Drop-in Reassurance */}
              <div className="p-6 rounded-3xl bg-slate-50 dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 text-xs space-y-2">
                <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#23a746]" />
                  <span>Nehru Place Technical Desk Drop-In</span>
                </h4>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                  Prefer in-person inspection? Visit our authorized technical center at <strong>B24 Deepali Building, 92 Nehru Place, New Delhi</strong>. Instant 15-minute diagnostic testing with on-the-spot cash or bank transfer.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Section: Looking to Sell More? */}
        <section className="flex justify-center">
          <div className="w-full max-w-4xl p-8 sm:p-12 rounded-3xl bg-[#f6f6f6] dark:bg-[#0E1A33] border-2 border-[#23a746] text-center space-y-4 shadow-sm">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Looking to Sell More?
            </h2>

            <p className="text-base sm:text-lg font-medium text-slate-600 dark:text-slate-300">
              We also buy: <strong>Gaming PCs • Computer Accessories • Office Workstations</strong>
            </p>

            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
              Declutter your space and get the best value for your tech—<br />
              <strong className="text-[#23a746]">Sell your used laptop or device with Neoatom Biztech Solutions today!</strong>
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#valuation-form"
                className="px-8 py-3.5 rounded-full bg-[#23a746] hover:bg-[#1e7b3a] text-white font-bold text-sm shadow-md transition-all hover:scale-105 inline-block"
              >
                Sell Now
              </a>
              <Link
                href="/bulk-order"
                className="px-8 py-3.5 rounded-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-[#23a746] text-slate-800 dark:text-slate-200 font-bold text-sm transition-all inline-block"
              >
                Bulk Office IT Buyback (5+ Units)
              </Link>
            </div>
          </div>
        </section>

        {/* 8. Section: Frequently Asked Questions (Accordion) */}
        <section className="max-w-4xl mx-auto space-y-6 pt-4">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Everything you need to know about selling your used laptop to us
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-slate-900 dark:text-white"
                >
                  <span className="flex items-center gap-2.5">
                    <HelpCircle className="w-4 h-4 text-[#23a746] shrink-0" />
                    <span>{faq.q}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0 ${
                      openFaq === idx ? "rotate-180 text-[#23a746]" : ""
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 pt-1 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800/60 leading-relaxed animate-in fade-in duration-150">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
