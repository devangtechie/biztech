"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart-context";
import { useUserAuth } from "@/lib/user-auth-context";
import { tokens } from "@/styles/tokens";
import toast from "react-hot-toast";
import {
  Trash2,
  ShieldCheck,
  Tag,
  ArrowRight,
  CreditCard,
  Building,
  CheckCircle2,
  ShoppingBag,
  RotateCcw,
  Truck,
  Receipt,
  User,
  FileText,
  Sparkles,
  Lock,
} from "lucide-react";

export default function CartAndCheckoutPage() {
  const router = useRouter();
  const { isLoggedIn, user } = useUserAuth();
  const {
    cart,
    removeFromCart,
    clearCart,
    subtotalPaise,
    discountPaise,
    totalPaise,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useCart();

  // Checkout Form State
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [addressLine1, setAddressLine1] = useState("");
  const [addressLine2, setAddressLine2] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("Delhi");
  const [pincode, setPincode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"RAZORPAY" | "COD">("RAZORPAY");

  // Billing Preference: Bill with GST vs Bill without GST Toggle
  const [billWithGst, setBillWithGst] = useState<boolean>(false);
  const [gstin, setGstin] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [consentTerms, setConsentTerms] = useState(true);

  // Coupon Input
  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState<string | null>(null);
  const [couponSuccess, setCouponSuccess] = useState<string | null>(null);

  // Order processing state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState<any | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const preferred = sessionStorage.getItem("biztech_preferred_payment");
      if (preferred === "PARTIAL") {
        setPaymentMethod("COD");
      }
      const savedPhone = sessionStorage.getItem("biztech_buyer_phone");
      const savedName = sessionStorage.getItem("biztech_buyer_name");
      if (savedPhone) setPhone(savedPhone);
      if (savedName) setFullName(savedName);
    }
  }, []);

  // Autofill from logged in customer profile
  useEffect(() => {
    if (isLoggedIn && user) {
      if (user.name) setFullName(user.name);
      if (user.email) setEmail(user.email);
      if (user.phone) setPhone(user.phone.replace(/^\+91\s*/, ''));
      if (user.addresses && user.addresses.length > 0) {
        const addr = user.addresses[0];
        if (addr.addressLine1) setAddressLine1(addr.addressLine1);
        if (addr.addressLine2) setAddressLine2(addr.addressLine2);
        if (addr.city) setCity(addr.city);
        if (addr.state) setState(addr.state);
        if (addr.pincode) setPincode(addr.pincode);
      }
    }
  }, [isLoggedIn, user]);

  // 18% GST Calculations
  const taxableBasePaise = Math.round((totalPaise * 100) / 118);
  const gstAmountPaise = totalPaise - taxableBasePaise;

  const formatPrice = (paise: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(paise / 100);
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    setCouponSuccess(null);
    const code = couponInput.trim().toUpperCase();
    if (!code) return;

    if (code === "NEO500") {
      applyCoupon({
        code: "NEO500",
        discountValue: 500,
        discountType: "FLAT",
        isPrepaidOnly: true,
      });
      setCouponSuccess("Coupon NEO500 applied! Flat ₹500 off on prepaid orders.");
      setCouponInput("");
    } else if (code === "WELCOME1000") {
      if (subtotalPaise < 4000000) {
        setCouponError("WELCOME1000 requires minimum order value of ₹40,000.");
        return;
      }
      applyCoupon({
        code: "WELCOME1000",
        discountValue: 1000,
        discountType: "FLAT",
        isPrepaidOnly: false,
      });
      setCouponSuccess("Coupon WELCOME1000 applied! ₹1,000 discount.");
      setCouponInput("");
    } else {
      setCouponError("Invalid or expired coupon code.");
    }
  };

  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!isLoggedIn) {
      toast.error("Please sign in or create an account to place your order.");
      router.push("/login?redirect=/cart");
      return;
    }

    if (!consentTerms) {
      alert("Please accept the terms & conditions to proceed.");
      return;
    }

    // Validate GSTIN if user opted for Bill with GST
    if (billWithGst) {
      if (!gstin.trim() || !companyName.trim()) {
        alert("Please provide both your Registered Company Name and 15-character GSTIN number to generate a GST Tax Invoice.");
        return;
      }
      const gstinRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;
      if (!gstinRegex.test(gstin.trim())) {
        alert("Please enter a valid 15-character Indian GSTIN format (e.g. 07AAAAA0000A1Z5).");
        return;
      }
    }

    // Prepaid-only coupon restriction check
    if (appliedCoupon?.isPrepaidOnly && paymentMethod === "COD") {
      alert(`Coupon ${appliedCoupon.code} is valid only for prepaid orders (UPI/Cards). Please switch payment method or remove coupon.`);
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/orders/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          addressLine1,
          addressLine2,
          city,
          state,
          pincode,
          paymentMethod,
          billWithGst,
          gstin: billWithGst ? gstin.trim().toUpperCase() : null,
          companyName: billWithGst ? companyName.trim() : null,
          couponCode: appliedCoupon?.code,
          cartItems: cart.map((item) => ({ laptopId: item.id, quantity: 1 })),
          consentTerms,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        clearCart();
        setOrderComplete(data.order);
      } else {
        alert(data.error || "Order creation failed. Please verify your details.");
      }
    } catch {
      alert("Network error processing order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Order Complete Thank-You View
  if (orderComplete) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 mx-auto flex items-center justify-center mb-4">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <span className="text-xs font-bold uppercase tracking-widest text-primary">
          Order Confirmed
        </span>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white mt-1">
          Thank You, {orderComplete.shippingName}!
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
          Your order <strong>{orderComplete.orderNumber}</strong> has been placed successfully. A confirmation message and invoice details have been dispatched to <strong>{orderComplete.guestEmail || email}</strong> and WhatsApp.
        </p>

        <div className="mt-8 p-6 rounded-3xl bg-slate-50 dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 text-left text-xs space-y-3">
          <div className="flex justify-between pb-3 border-b border-slate-200 dark:border-slate-800 font-bold">
            <span>Order Number</span>
            <span className="text-primary font-mono">{orderComplete.orderNumber}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-400">Billing / Invoice Type</span>
            <span className="font-bold text-slate-900 dark:text-white">
              {orderComplete.gstin ? (
                <span className="text-emerald-600 dark:text-emerald-400">
                  Bill with GST (GSTIN: {orderComplete.gstin} • {orderComplete.companyName})
                </span>
              ) : (
                <span className="text-slate-600 dark:text-slate-300">
                  Bill without GST (Individual Retail Consumer Bill)
                </span>
              )}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-400">Payment Status</span>
            <span className="font-bold text-emerald-600">{orderComplete.paymentStatus} ({orderComplete.paymentMethod})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Delivery Address</span>
            <span className="font-medium text-slate-900 dark:text-white">
              {orderComplete.shippingAddress}, {orderComplete.shippingCity}, {orderComplete.shippingState} - {orderComplete.shippingPincode}
            </span>
          </div>
          <div className="flex justify-between pt-3 border-t border-slate-200 dark:border-slate-800 font-bold text-sm">
            <span>Total Amount Paid</span>
            <span className="text-slate-900 dark:text-white">{formatPrice(orderComplete.totalPaise)}</span>
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/laptops"
            className="px-6 py-3 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-md transition-colors"
          >
            Continue Shopping
          </Link>
          <Link
            href="/"
            className="px-6 py-3 rounded-full border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  // Empty Cart View
  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 mx-auto flex items-center justify-center mb-4">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">
          Your Shopping Cart is Empty
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
          Explore certified refurbished laptops from Dell, HP, ThinkPad and Apple with up to 12 months warranty.
        </p>
        <Link
          href="/laptops"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary-hover text-white font-bold text-xs shadow-md transition-transform hover:scale-105"
        >
          <span>Browse Laptops</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mb-8">
        Review Cart & Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Cart Items, Shipping & Billing Details (7 Cols) */}
        <div className="lg:col-span-7 space-y-8">
          {/* Cart Items List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
              <span className="font-bold text-xs uppercase tracking-wider text-slate-400">
                Items in Cart ({cart.length})
              </span>
              <span className="text-[11px] text-slate-500 font-medium">
                100% Insured Pan-India Express Delivery
              </span>
            </div>

            {cart.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-4"
              >
                <div className="w-20 h-16 rounded-xl bg-slate-50 dark:bg-slate-900 overflow-hidden shrink-0">
                  <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                </div>

                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold text-primary uppercase">{item.brandName}</span>
                  <Link href={`/laptops/${item.slug}`}>
                    <h3 className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white truncate hover:text-primary">
                      {item.title}
                    </h3>
                  </Link>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {item.ramGb}GB RAM • {item.storageGb}GB SSD • {item.warrantyMonths}M Warranty
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <p className="font-black text-sm text-slate-900 dark:text-white">
                    {formatPrice(item.sellingPricePaise)}
                  </p>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    aria-label="Remove item"
                    className="text-red-500 hover:text-red-700 text-xs mt-1 p-1 inline-flex items-center gap-1 font-semibold"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Remove</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Shipping Address & Details Form */}
          <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-6">
            {/* ====================================================================
                BILLING & GST INVOICE PREFERENCE (WITH / WITHOUT GST TOGGLE)
               ==================================================================== */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-black text-base text-slate-900 dark:text-white flex items-center gap-2">
                  <Receipt className="w-4 h-4 text-primary" />
                  <span>Billing & Invoice Preference</span>
                </h3>
                <span className="text-[11px] font-bold text-slate-400">Choose Invoice Type</span>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Do you want your bill with or without GST? Select your preference below:
              </p>

              {/* 2-Option Toggle: Bill without GST vs Bill with GST */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {/* Option 1: Bill without GST (Personal / Consumer Bill) */}
                <button
                  type="button"
                  onClick={() => {
                    setBillWithGst(false);
                    setGstin("");
                    setCompanyName("");
                  }}
                  className={`p-4 rounded-2xl border-2 text-left transition-all relative ${
                    !billWithGst
                      ? "border-primary bg-primary/5 dark:bg-primary/10 shadow-sm"
                      : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-transparent"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                      <User className="w-4 h-4 text-slate-500" />
                      <span>Bill without GST</span>
                    </span>
                    <span
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        !billWithGst ? "border-primary bg-primary" : "border-slate-400"
                      }`}
                    >
                      {!billWithGst && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Standard personal retail receipt for individual consumers, students & home users. (No business GSTIN needed).
                  </p>
                  <span className="inline-block mt-2 text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold px-2 py-0.5 rounded">
                    Personal Consumer Bill
                  </span>
                </button>

                {/* Option 2: Bill with GST (Tax Invoice with ITC) */}
                <button
                  type="button"
                  onClick={() => setBillWithGst(true)}
                  className={`p-4 rounded-2xl border-2 text-left transition-all relative ${
                    billWithGst
                      ? "border-primary bg-primary/5 dark:bg-primary/10 shadow-sm"
                      : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-transparent"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                      <Building className="w-4 h-4 text-emerald-500" />
                      <span>Bill with GST</span>
                    </span>
                    <span
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        billWithGst ? "border-primary bg-primary" : "border-slate-400"
                      }`}
                    >
                      {billWithGst && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Official GST Tax Invoice with your business GSTIN for 18% Input Tax Credit (ITC) claim.
                  </p>
                  <span className="inline-block mt-2 text-[10px] bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold px-2 py-0.5 rounded">
                    18% Input Tax Credit (ITC)
                  </span>
                </button>
              </div>

              {/* If Bill with GST is chosen, open GSTIN and Company Name fields */}
              {billWithGst && (
                <div className="mt-4 p-4 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                    <Building className="w-4 h-4" />
                    <span>Registered Business Information for Tax Invoice</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                        GSTIN Number (15 Characters) *
                      </label>
                      <input
                        type="text"
                        required={billWithGst}
                        value={gstin}
                        onChange={(e) => setGstin(e.target.value.toUpperCase())}
                        placeholder="07AAAAA0000A1Z5"
                        maxLength={15}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0E1A33] text-slate-900 dark:text-white font-mono uppercase focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Registered Company / Business Name *
                      </label>
                      <input
                        type="text"
                        required={billWithGst}
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="e.g. Acme Tech Solutions Pvt Ltd"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#0E1A33] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    ✓ Official GST Tax Invoice with HSN code 84713010 and 18% GST breakdown will be delivered along with the shipment and emailed to your address for ITC claim.
                  </p>
                </div>
              )}
            </div>

            {/* Shipping & Delivery Address Form */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="font-black text-base text-slate-900 dark:text-white flex items-center gap-2">
                <Truck className="w-4 h-4 text-primary" />
                <span>Shipping & Delivery Address</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Recipient's Name"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Phone Number (10 Digits) *
                  </label>
                  <input
                    type="tel"
                    required
                    pattern="[6-9][0-9]{9}"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 9811223344"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Email Address (For Tax Invoice & Tracking) *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Street Address / Flat / Floor / Building *
                  </label>
                  <input
                    type="text"
                    required
                    value={addressLine1}
                    onChange={(e) => setAddressLine1(e.target.value)}
                    placeholder="House/Office No., Street, Area"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. New Delhi, Bengaluru"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      State *
                    </label>
                    <input
                      type="text"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="Delhi"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      PIN Code *
                    </label>
                    <input
                      type="text"
                      required
                      pattern="[1-9][0-9]{5}"
                      value={pincode}
                      onChange={(e) => setPincode(e.target.value)}
                      placeholder="110019"
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <h3 className="font-black text-base text-slate-900 dark:text-white flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-primary" />
                <span>Choose Payment Method</span>
              </h3>

              <div className="space-y-3">
                <label
                  className={`p-4 rounded-2xl border-2 flex items-start gap-3 cursor-pointer transition-all ${
                    paymentMethod === "RAZORPAY"
                      ? "border-primary bg-primary/5 dark:bg-primary/10"
                      : "border-slate-200 dark:border-slate-800"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="RAZORPAY"
                    checked={paymentMethod === "RAZORPAY"}
                    onChange={() => setPaymentMethod("RAZORPAY")}
                    className="mt-1 text-primary focus:ring-primary"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-sm text-slate-900 dark:text-white">
                        Full Payment (Prepaid via Razorpay)
                      </span>
                      <span className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                        {formatPrice(totalPaise)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Pay the entire amount now via UPI, Cards, NetBanking.
                    </p>
                    <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30">
                      <span>🎉</span>
                      <span>Now EMI Available on Biztech!</span>
                    </div>
                  </div>
                </label>

                <label
                  className={`p-4 rounded-2xl border-2 flex items-start gap-3 cursor-pointer transition-all ${
                    paymentMethod === "COD"
                      ? "border-primary bg-primary/5 dark:bg-primary/10"
                      : "border-slate-200 dark:border-slate-800"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="COD"
                    checked={paymentMethod === "COD"}
                    onChange={() => setPaymentMethod("COD")}
                    className="mt-1 text-primary focus:ring-primary"
                  />
                  <div className="flex-1 space-y-1">
                    <span className="font-bold text-sm text-slate-900 dark:text-white">
                      Partial Prepaid + COD
                    </span>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Pay deposit now, rest on delivery.
                    </p>
                    <div className="mt-2 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 space-y-1 text-xs">
                      <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                        <span>Pay now (5% deposit)</span>
                        <span className="font-mono font-bold">
                          {formatPrice(Math.round(totalPaise * 0.05))}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-[11px]">
                        <span>then on delivery</span>
                        <span className="font-mono font-semibold">
                          {formatPrice(totalPaise - Math.round(totalPaise * 0.05))}
                        </span>
                      </div>
                    </div>
                  </div>
                </label>
              </div>

              {/* Terms Checkbox */}
              <div className="pt-2">
                <label className="flex items-start gap-2 cursor-pointer text-xs text-slate-500 dark:text-slate-400">
                  <input
                    type="checkbox"
                    checked={consentTerms}
                    onChange={(e) => setConsentTerms(e.target.checked)}
                    className="w-4 h-4 rounded text-primary mt-0.5"
                  />
                  <span>
                    I accept the Neoatom Biztech{" "}
                    <Link href="/policies/terms-and-conditions" target="_blank" className="text-primary underline">
                      Terms of Service
                    </Link>
                    ,{" "}
                    <Link href="/policies/return-and-refund" target="_blank" className="text-primary underline">
                      7-Day Replacement Policy
                    </Link>{" "}
                    and Privacy Policy.
                  </span>
                </label>
              </div>
            </div>
          </form>
        </div>

        {/* Right Column: Order Summary, Pricing Breakdown & Coupon (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Coupon Box */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm">
            <h3 className="font-black text-sm text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <Tag className="w-4 h-4 text-primary" />
              <span>Apply Discount Coupon</span>
            </h3>

            {appliedCoupon ? (
              <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
                <div>
                  <span className="font-mono font-bold text-xs text-emerald-800 dark:text-emerald-300">
                    {appliedCoupon.code}
                  </span>
                  <p className="text-[11px] text-emerald-700 dark:text-emerald-400">
                    {appliedCoupon.isPrepaidOnly ? "Flat ₹500 prepaid order discount" : "Discount applied"}
                  </p>
                </div>
                <button
                  onClick={removeCoupon}
                  className="text-xs font-bold text-red-500 hover:underline"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} className="space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter coupon (e.g. NEO500)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    className="flex-1 px-3 py-2 text-xs font-mono uppercase rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-colors"
                  >
                    Apply
                  </button>
                </div>

                {couponError && <p className="text-xs text-red-500 font-medium">{couponError}</p>}
                {couponSuccess && <p className="text-xs text-emerald-600 font-medium">{couponSuccess}</p>}

                <div className="mt-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-800/40 text-[11px] text-slate-500">
                  💡 Tip: Use coupon <strong>NEO500</strong> for flat ₹500 off on prepaid orders.
                </div>
              </form>
            )}
          </div>

          {/* Pricing Breakdown Card */}
          <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h3 className="font-black text-sm text-slate-900 dark:text-white">
              Order Pricing Breakdown
            </h3>

            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>Subtotal ({cart.length} Unit)</span>
                <span>{formatPrice(subtotalPaise)}</span>
              </div>

              {discountPaise > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                  <span>Coupon Discount ({appliedCoupon?.code})</span>
                  <span>- {formatPrice(discountPaise)}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>Express Pan-India Delivery</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">FREE</span>
              </div>

              {/* Dynamic Invoice Type Card based on Toggle */}
              {billWithGst ? (
                <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs space-y-1.5 my-2">
                  <div className="flex items-center justify-between font-bold text-emerald-800 dark:text-emerald-300">
                    <span className="flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5" />
                      <span>Bill with GST (Tax Invoice)</span>
                    </span>
                    <span className="text-[10px] bg-emerald-600 text-white px-2 py-0.5 rounded-full font-mono">
                      18% ITC
                    </span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-400 text-[11px]">
                    <span>Taxable Base Value:</span>
                    <span className="font-mono">{formatPrice(taxableBasePaise)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600 dark:text-slate-400 text-[11px]">
                    <span>18% GST (CGST+SGST/IGST):</span>
                    <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                      {formatPrice(gstAmountPaise)}
                    </span>
                  </div>
                  <p className="text-[10px] text-emerald-700 dark:text-emerald-400 pt-1 border-t border-emerald-200/60 dark:border-emerald-800/60">
                    💰 Your business can claim <strong>{formatPrice(gstAmountPaise)}</strong> as Input Tax Credit (ITC) with GSTIN.
                  </p>
                </div>
              ) : (
                <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800 text-xs space-y-1 my-2">
                  <div className="flex items-center justify-between font-bold text-slate-700 dark:text-slate-300">
                    <span className="flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-primary" />
                      <span>Bill without GST</span>
                    </span>
                    <span className="text-[10px] bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-0.5 rounded-full">
                      Personal Receipt
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Standard retail consumer bill issued for personal use (no business GSTIN attached). Price is inclusive of all taxes.
                  </p>
                </div>
              )}

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-between font-black text-base text-slate-900 dark:text-white">
                <span>Final Payable Amount</span>
                <span>{formatPrice(totalPaise)}</span>
              </div>
            </div>

            {!isLoggedIn && (
              <div className="p-3.5 rounded-2xl bg-amber-500/10 border-2 border-amber-500/40 text-amber-900 dark:text-amber-300 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span className="font-bold">Sign In Required to Complete Order</span>
                </div>
                <Link
                  href="/login?redirect=/cart"
                  className="px-3.5 py-1.5 rounded-xl bg-primary text-white font-bold text-xs shrink-0 hover:bg-primary-hover shadow-sm"
                >
                  Sign In / Register
                </Link>
              </div>
            )}

            <button
              type="submit"
              form="checkout-form"
              disabled={isSubmitting || cart.length === 0}
              className="w-full py-3.5 rounded-2xl bg-primary hover:bg-primary-hover text-white font-bold text-sm shadow-lg transition-transform hover:scale-[1.01]"
            >
              {!isLoggedIn
                ? "🔒 Sign In to Complete Order"
                : isSubmitting
                ? "Securing Order & Generating Invoice..."
                : `Place Order • ${formatPrice(totalPaise)}`}
            </button>

            <div className="pt-2 flex items-center justify-center gap-2 text-[11px] text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Razorpay 256-bit SSL Encrypted Checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
