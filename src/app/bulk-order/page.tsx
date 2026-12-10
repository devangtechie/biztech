"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Boxes,
  ShieldCheck,
  Truck,
  CheckCircle2,
  PhoneCall,
  MessageCircle,
  ArrowRight,
  Sparkles,
  Building2,
  Users,
  GraduationCap,
  Star,
  FileCheck2,
  Headphones,
} from "lucide-react";
import { tokens } from "@/styles/tokens";

export default function BulkOrderPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    phone: "",
    email: "",
    city: "",
    quantity: "11-25 Units",
    preferredBrand: "ThinkPad / Latitude Business Laptops",
    budgetPerUnit: "₹20,000 – ₹30,000",
    notes: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/bulk-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit request");
      }

      setSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err.message || "Something went wrong. Please call or WhatsApp us.");
    } finally {
      setSubmitting(false);
    }
  };

  const corporateLaptops = [
    {
      title: "Lenovo ThinkPad T480 Intel Core i5 8th Gen",
      specs: "16GB RAM • 512GB SSD • 14\" FHD • Dual Battery System",
      regularPrice: "₹88,000",
      bulkPrice: "From ₹18,500",
      savings: "Save 78%",
      slug: "lenovo-thinkpad-t480-intel-core-i5-8th-gen",
    },
    {
      title: "Dell Latitude 7490 Core i7 8th Gen Touchscreen",
      specs: "16GB RAM • 512GB NVMe • 14\" FHD Touch • Backlit Keyboard",
      regularPrice: "₹96,000",
      bulkPrice: "From ₹22,999",
      savings: "Save 76%",
      slug: "dell-latitude-7490-touch-intel-core-i7-8th-gen",
    },
    {
      title: "HP EliteBook 840 G6 Intel Core i5 8th Gen",
      specs: "16GB RAM • 256GB NVMe • 14\" IPS FHD • Bang & Olufsen Audio",
      regularPrice: "₹84,000",
      bulkPrice: "From ₹19,999",
      savings: "Save 75%",
      slug: "hp-elitebook-840-g6-intel-core-i5-8th-gen",
    },
    {
      title: "Apple MacBook Pro A1989 Intel Core i7 Touch Bar",
      specs: "16GB RAM • 1TB SSD • 13.3\" Retina Display • macOS Sonoma",
      regularPrice: "₹1,45,000",
      bulkPrice: "From ₹44,900",
      savings: "Save 69%",
      slug: "apple-macbook-pro-a1989-intel-core-i7-133-inch-touch-bar-macos-refurbished",
    },
  ];

  return (
    <div className="bg-white dark:bg-[#070D18] text-slate-800 dark:text-slate-200 min-h-screen transition-colors">
      {/* 1. Breadcrumbs */}
      <div className="border-b border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-[#0B1220]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 text-xs text-slate-500">
          <Link href="/" className="hover:text-primary flex items-center gap-1">
            <span>Home</span>
          </Link>
          <span className="text-slate-400">/</span>
          <span className="font-semibold text-slate-800 dark:text-slate-200">Bulk Order</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-16">
        {/* 2. Hero Section: Premium Refurbished Technology */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/60 text-[#23a746] text-xs font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Certified Enterprise B2B Procurement</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-none">
              Premium Refurbished Technology
            </h1>

            <div className="space-y-3">
              <p className="text-xl sm:text-2xl font-bold text-[#1e7b3a] dark:text-[#23a746]">
                Smart Tech. Premium Value.
              </p>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Discover professionally certified refurbished laptops with enterprise performance, warranty assurance &amp; exceptional savings for startups, enterprises, educational institutions and modern workspaces.
              </p>
            </div>

            <div className="pt-3 flex flex-wrap items-center gap-3">
              <a
                href="#quote-form"
                className="px-8 py-3.5 rounded-full bg-[#23a746] hover:bg-[#1e7b3a] text-white font-bold text-xs shadow-lg transition-transform hover:-translate-y-0.5 inline-flex items-center gap-2"
              >
                <span>Request Custom Quote</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/919217177035?text=Hello%20Neoatom%20Biztech%20Solutions,%20I%20am%20interested%20in%20a%20bulk%20laptop%20order"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-xs transition-colors inline-flex items-center gap-2"
              >
                <Headphones className="w-4 h-4 text-[#23a746]" />
                <span>Talk to B2B Specialist</span>
              </a>
            </div>
          </div>

          {/* Right Hero Graphic Showcase (ezyrefurb bulkbanner image) */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full aspect-[16/10] max-w-xl rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-slate-900">
              <Image
                src="/images/bulk/bulkbanner.png"
                alt="Refurbished Enterprise Laptop Fleets"
                fill
                sizes="(max-width: 1024px) 100vw, 650px"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                <div className="text-white space-y-1">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#23a746]">
                    Tier-1 Hardware
                  </span>
                  <p className="text-sm font-bold">Dell Latitude • Lenovo ThinkPad • HP EliteBook • Apple MacBook</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Section: Trusted Nationwide (Enterprise Stats Strip) */}
        <section className="p-8 sm:p-10 rounded-3xl bg-slate-50 dark:bg-[#0B1220] border border-slate-200 dark:border-slate-800 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#23a746]">
            Trusted Nationwide
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1 mb-8">
            Trusted By India&apos;s Leading Enterprises
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
              <p className="text-3xl sm:text-4xl font-black text-[#23a746] font-mono">1000+</p>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1">Enterprise Clients</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Startups, MNCs &amp; Schools</p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
              <p className="text-3xl sm:text-4xl font-black text-[#23a746] font-mono">2.5L+</p>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1">Devices Deployed</p>
              <p className="text-[11px] text-slate-400 mt-0.5">100% Tested &amp; Certified</p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
              <p className="text-3xl sm:text-4xl font-black text-[#23a746] font-mono">19,000+</p>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1">Pincodes Served</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Pan-India Express Logistics</p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
              <div className="flex items-center justify-center gap-1 text-amber-400">
                <Star className="w-6 h-6 fill-amber-400" />
                <span className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white font-mono">4.8</span>
              </div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-1">Enterprise Rating</p>
              <p className="text-[11px] text-slate-400 mt-0.5">Top-rated Corporate SLA</p>
            </div>
          </div>
        </section>

        {/* 4. Section: Get a Quote Form */}
        <section id="quote-form" className="scroll-mt-12 space-y-6">
          <div className="text-center max-w-xl mx-auto mb-8">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Get a Quote
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Contact our bulk sales team for special pricing &amp; personalized assistance. We ensure affordable pricing, trusted quality, and smooth delivery for all bulk orders.
            </p>
          </div>

          <div className="max-w-3xl mx-auto p-6 sm:p-10 rounded-3xl bg-white dark:bg-[#0E1A33] border-2 border-slate-200 dark:border-slate-800 shadow-xl">
            {submitted ? (
              <div className="text-center py-12 space-y-4 animate-in fade-in duration-300">
                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-[#23a746] mx-auto flex items-center justify-center shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Quote Request Received!
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                  Thank you, <strong>{formData.fullName}</strong>. Our dedicated B2B sales account manager is reviewing your requirements for <strong>{formData.quantity}</strong> and will connect via WhatsApp/Email within <strong>25 minutes</strong> with a formal GST quote.
                </p>
                <div className="pt-4 flex justify-center gap-3">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700"
                  >
                    Submit Another Inquiry
                  </button>
                  <a
                    href={`https://wa.me/919217177035?text=${encodeURIComponent(`Hi, I just submitted a bulk quote for ${formData.quantity} (${formData.preferredBrand}). Please expedite my quotation.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-2.5 rounded-full bg-[#23a746] text-white text-xs font-bold shadow hover:bg-[#1e7b3a]"
                  >
                    Follow up on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-300 text-xs font-bold">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Your Full Name"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746]"
                    />
                  </div>

                  {/* Company / Institution Name */}
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Company / Organization Name
                    </label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="e.g. Acme Innovations Pvt. Ltd."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746]"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      pattern="[6-9][0-9]{9}"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746]"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Official Work Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="work@company.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746]"
                    />
                  </div>

                  {/* Number of Units */}
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Number Of Units *
                    </label>
                    <select
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746] cursor-pointer"
                    >
                      <option value="5-10 Units" className="dark:bg-slate-900">5 – 10 Units (Small Team)</option>
                      <option value="11-25 Units" className="dark:bg-slate-900">11 – 25 Units (Standard Fleet)</option>
                      <option value="26-50 Units" className="dark:bg-slate-900">26 – 50 Units (Branch / Division)</option>
                      <option value="51-100 Units" className="dark:bg-slate-900">51 – 100 Units (Large Deployment)</option>
                      <option value="100+ Enterprise Fleet" className="dark:bg-slate-900">100+ Units (Enterprise / Campus)</option>
                    </select>
                  </div>

                  {/* City */}
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      City / Delivery Hub *
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="e.g. New Delhi, Bengaluru, Mumbai"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746]"
                    />
                  </div>
                </div>

                {/* Preferred Brand / Category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Preferred Category / Model
                    </label>
                    <select
                      name="preferredBrand"
                      value={formData.preferredBrand}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746] cursor-pointer"
                    >
                      <option value="ThinkPad / Latitude Business Laptops" className="dark:bg-slate-900">Lenovo ThinkPad / Dell Latitude</option>
                      <option value="HP EliteBook Series" className="dark:bg-slate-900">HP EliteBook / ProBook</option>
                      <option value="Apple MacBook Pro / Air" className="dark:bg-slate-900">Apple MacBook Air &amp; Pro</option>
                      <option value="Precision & CAD Workstations" className="dark:bg-slate-900">High-Performance Workstations</option>
                      <option value="Budget Educational Laptops (Under ₹20,000)" className="dark:bg-slate-900">Budget Educational Laptops</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Target Budget per Unit
                    </label>
                    <input
                      type="text"
                      name="budgetPerUnit"
                      value={formData.budgetPerUnit}
                      onChange={handleChange}
                      placeholder="e.g. ₹20,000 – ₹25,000"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746]"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Specific Requirements / Message *
                  </label>
                  <textarea
                    rows={3}
                    name="notes"
                    required
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Specify target RAM, SSD sizes, operating systems, delivery timeframe, or custom software requirements..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#23a746]"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <p className="text-[11px] text-slate-400">
                    ⏱️ We&apos;ll aim to get back to you within <strong>25 mins</strong> with formal GST pricing.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 rounded-2xl bg-[#23a746] hover:bg-[#1e7b3a] disabled:opacity-60 text-white font-bold text-sm shadow-lg transition-transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  {submitting ? (
                    <span>Submitting Inquiry...</span>
                  ) : (
                    <>
                      <span>Get Detailed Quote</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </section>

        {/* 5. Section: Enterprise IT Solutions, Built Smarter (3 Target Audience Cards) */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Enterprise IT Solutions, Built Smarter
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              From startups to large enterprises, Neoatom Biztech Solutions delivers reliable refurbished technology solutions designed to reduce costs without compromising performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: Enterprises */}
            <div className="p-8 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:-translate-y-1.5 transition-all">
              <div className="space-y-3">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#23a746]">
                  FOR ENTERPRISES
                </span>
                <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#23a746] flex items-center justify-center">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Enterprise Programs
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Scalable procurement, customized hardware imaging, buffer standby stock, and dedicated SLA management for growing corporate organizations.
                </p>
              </div>
              <a
                href="#quote-form"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#23a746] hover:underline"
              >
                <span>Explore Solutions</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Card 2: SMBs */}
            <div className="p-8 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:-translate-y-1.5 transition-all">
              <div className="space-y-3">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#23a746]">
                  FOR SMBS &amp; STARTUPS
                </span>
                <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#23a746] flex items-center justify-center">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Business Devices
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Affordable premium refurbished laptops with high performance, preserving critical operating capital with immediate hardware warranty replacement.
                </p>
              </div>
              <a
                href="#quote-form"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#23a746] hover:underline"
              >
                <span>Get SMB Pricing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Card 3: Institutions */}
            <div className="p-8 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:-translate-y-1.5 transition-all">
              <div className="space-y-3">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#23a746]">
                  FOR INSTITUTIONS &amp; LABS
                </span>
                <div className="w-12 h-12 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-[#23a746] flex items-center justify-center">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Academic &amp; Lab Fleets
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Budget-optimized bulk fleets for computer labs, coaching centers, colleges, and training institutes with uniform hardware and OS configurations.
                </p>
              </div>
              <a
                href="#quote-form"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#23a746] hover:underline"
              >
                <span>Request Lab Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* 6. Section: End-to-End IT Asset Lifecycle Solutions (4 Pillars with real icons) */}
        <section className="p-8 sm:p-12 rounded-3xl bg-[#f2fff4] dark:bg-[#081a10] border border-emerald-200 dark:border-emerald-900/50 shadow-sm">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-4xl font-black text-[#1e7b3a] dark:text-white tracking-tight">
              End-to-End IT Asset Lifecycle Solutions
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
              A closed-loop IT asset lifecycle programme — from procurement through to certified disposal — designed specifically for compliance-intensive environments.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Pillar 1 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1A33] border border-emerald-300 dark:border-emerald-800 shadow-sm text-center flex flex-col items-center">
              <div className="w-14 h-14 relative mb-4">
                <Image
                  src="/images/bulk/return.png"
                  alt="Buyback of Old Assets"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2">
                Buyback of Old Assets
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Structured buyback of your existing devices to recover capital and reduce balance sheet write-off exposure.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1A33] border border-emerald-300 dark:border-emerald-800 shadow-sm text-center flex flex-col items-center">
              <div className="w-14 h-14 relative mb-4">
                <Image
                  src="/images/bulk/gear.png"
                  alt="Refurbish & Redeploy"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2">
                Refurbish &amp; Redeploy
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Certified refurbishment, internal redeployment, and component upgrades to maximize device longevity.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1A33] border border-emerald-300 dark:border-emerald-800 shadow-sm text-center flex flex-col items-center">
              <div className="w-14 h-14 relative mb-4">
                <Image
                  src="/images/bulk/laptop.png"
                  alt="Certified Data Sanitization"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2">
                Certified Data Sanitization
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                NIST 800-88 compliant cryptographic disk sanitization with official tamper-proof erasure certificates.
              </p>
            </div>

            {/* Pillar 4 */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1A33] border border-emerald-300 dark:border-emerald-800 shadow-sm text-center flex flex-col items-center">
              <div className="w-14 h-14 relative mb-4">
                <Image
                  src="/images/bulk/technology.png"
                  alt="Compliant IT E-Waste Disposal"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2">
                Compliant E-Waste Disposal
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Environmentally certified disposal meeting Central Pollution Control Board (CPCB) recycling mandates.
              </p>
            </div>
          </div>
        </section>

        {/* 7. Section: Why Enterprises Choose Neoatom Biztech Solutions (6 Value Pillars with real icons) */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
              Why Enterprises Choose Neoatom Biztech Solutions
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              The trusted partner for enterprise refurbished IT — premium quality, measurable savings, and sustainable technology solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Box 1: Save Up to 70% */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 relative shrink-0">
                <Image
                  src="/images/bulk/profit.png"
                  alt="Save Up to 70%"
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">Save Up to 70%</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Get tier-1 enterprise devices at a fraction of brand-new costs without compromising performance.
                </p>
              </div>
            </div>

            {/* Box 2: 72+ Quality Checks */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 relative shrink-0">
                <Image
                  src="/images/bulk/quality.png"
                  alt="72+ Quality Checks"
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">72+ Quality Checks</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Every device passes rigorous hardware diagnostic testing and stress benchmarks before dispatch.
                </p>
              </div>
            </div>

            {/* Box 3: Fast Deployment */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 relative shrink-0">
                <Image
                  src="/images/bulk/rush.png"
                  alt="Fast Deployment"
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">Fast Nationwide Deployment</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Quick pan-India logistics delivering direct to employee homes or central regional facilities.
                </p>
              </div>
            </div>

            {/* Box 4: Pan-India Warranty */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 relative shrink-0">
                <Image
                  src="/images/bulk/warranty.png"
                  alt="Pan-India Warranty"
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">Pan-India Warranty</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  6 to 12 months comprehensive hardware replacement guarantee with dedicated corporate SLA.
                </p>
              </div>
            </div>

            {/* Box 5: 100% GST Tax Benefit */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 relative shrink-0">
                <Image
                  src="/images/bulk/working.png"
                  alt="100% GST Tax Benefit"
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">100% GST Tax Invoices</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Fully compliant B2B invoices with registered GST numbers enabling 18% input tax credit recovery.
                </p>
              </div>
            </div>

            {/* Box 6: Green & Sustainable IT */}
            <div className="p-6 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm flex items-start gap-4 hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 relative shrink-0">
                <Image
                  src="/images/bulk/renewable.png"
                  alt="Green Sustainable IT"
                  fill
                  sizes="48px"
                  className="object-contain"
                />
              </div>
              <div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">Green &amp; Sustainable IT</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  Meaningfully shrink your corporate carbon footprint through verified circular economy hardware.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Section: Featured Corporate Fleet */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#23a746]">
                Popular Enterprise Models
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
                Top Bulk Laptop Configurations
              </h2>
            </div>
            <Link
              href="/laptops"
              className="text-xs font-bold text-[#23a746] hover:underline flex items-center gap-1"
            >
              <span>View All 150+ Laptops</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {corporateLaptops.map((lap, i) => (
              <div
                key={i}
                className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between hover:shadow-md hover:border-[#23a746] transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                      Commercial Grade
                    </span>
                    <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
                      {lap.savings}
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-2 group-hover:text-primary transition-colors">
                    {lap.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-mono leading-relaxed">
                    {lap.specs}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-baseline justify-between mb-3">
                    <div>
                      <p className="text-lg font-black text-[#23a746] font-mono">{lap.bulkPrice}</p>
                      <p className="text-[10px] text-slate-400 line-through">MRP: {lap.regularPrice}</p>
                    </div>
                  </div>
                  <a
                    href={`#quote-form`}
                    onClick={() => {
                      setFormData((prev) => ({
                        ...prev,
                        preferredBrand: lap.title,
                        notes: `Inquiry for bulk pricing on ${lap.title} (${lap.specs})`,
                      }));
                    }}
                    className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#23a746] hover:text-white text-slate-800 dark:text-slate-200 font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                  >
                    <span>Request Fleet Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
