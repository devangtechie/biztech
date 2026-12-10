'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { X, ArrowRight, ShieldCheck, Phone, User, Clock, CheckCircle2 } from 'lucide-react';
import { useCart, CartLaptop } from '@/lib/cart-context';
import { useUserAuth } from '@/lib/user-auth-context';

export interface BuyNowModalProps {
  isOpen: boolean;
  onClose: () => void;
  laptop: {
    id: string;
    title: string;
    modelName?: string;
    sellingPricePaise: number;
    mrpPaise?: number;
    imageUrl?: string;
    slug?: string;
    grade?: string;
    warrantyMonths?: number;
    processor?: string;
    ramGb?: number;
    storageGb?: number;
    brandName?: string;
  } | null;
}

export function BuyNowModal({ isOpen, onClose, laptop }: BuyNowModalProps) {
  const router = useRouter();
  const { addToCart } = useCart();
  const { isLoggedIn, user } = useUserAuth();
  const [selectedOption, setSelectedOption] = useState<'FULL' | 'PARTIAL'>('FULL');
  
  // WhatsApp Video Call & Customer contact state
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [preferredCallTime, setPreferredCallTime] = useState('Next 15-30 Mins (Immediate)');
  const [phoneError, setPhoneError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Autofill from logged in user
  useEffect(() => {
    if (isLoggedIn && user) {
      if (user.name) setCustomerName(user.name);
      if (user.phone) setCustomerPhone(user.phone.replace(/^\+91\s*/, ''));
    }
  }, [isLoggedIn, user]);

  if (!isOpen || !laptop) return null;

  const priceRupees = laptop.sellingPricePaise / 100;
  const depositRupees = priceRupees * 0.05; // Exactly 5% partial deposit
  const deliveryBalanceRupees = priceRupees - depositRupees; // 95% on delivery

  const formatCurrency = (val: number, showDecimals: boolean = false) => {
    return new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: showDecimals ? 2 : 0,
      minimumFractionDigits: showDecimals ? 2 : 0,
    }).format(val);
  };

  const handleContinue = async () => {
    const cleanPhone = customerPhone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setPhoneError('Please enter a valid 10-digit WhatsApp number');
      return;
    }
    setPhoneError('');
    setIsSubmitting(true);

    const formattedPhone = cleanPhone.length === 10 ? `+91 ${cleanPhone}` : `+${cleanPhone}`;
    const buyerName = customerName.trim() || 'Valued Buyer';

    // 1. Prepare cart item
    const cartItem: CartLaptop = {
      id: laptop.id,
      title: laptop.title,
      slug: laptop.slug || laptop.id,
      brandName: laptop.brandName || 'Certified',
      modelName: laptop.modelName || laptop.title,
      mrpPaise: laptop.mrpPaise || laptop.sellingPricePaise * 1.3,
      sellingPricePaise: laptop.sellingPricePaise,
      grade: laptop.grade || 'A',
      warrantyMonths: laptop.warrantyMonths || 12,
      imageUrl: laptop.imageUrl || '/images/products/thinkpad-1.png',
      processor: laptop.processor || 'Intel Core i5',
      ramGb: laptop.ramGb || 8,
      storageGb: laptop.storageGb || 256,
    };

    // 2. Add to cart
    addToCart(cartItem);

    // 3. Save selected payment option & contact info in session
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('biztech_preferred_payment', selectedOption);
      sessionStorage.setItem('biztech_buyer_phone', cleanPhone);
      sessionStorage.setItem('biztech_buyer_name', buyerName);
    }

    // 4. Send lead to server API so Admin Meetings Console receives it
    try {
      await fetch('/api/orders/buy-now-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: buyerName,
          customerPhone: formattedPhone,
          laptopId: laptop.id,
          laptopTitle: laptop.title,
          paymentOption: selectedOption,
          preferredCallTime,
          depositAmount: formatCurrency(depositRupees, true),
          balanceAmount: formatCurrency(deliveryBalanceRupees, true),
          totalAmount: formatCurrency(priceRupees),
        }),
      });
    } catch (e) {
      console.warn('Could not post lead to server, continuing with checkout');
    }

    // 5. Build pre-filled WhatsApp message for Admin & Customer
    const productUrl = `https://biztechsolutions.in/products/${laptop.slug || laptop.id}`;
    const paymentText =
      selectedOption === 'FULL'
        ? `Full Payment (Rs. ${formatCurrency(priceRupees)})`
        : `Partial Prepaid 5% (Deposit: Rs. ${formatCurrency(depositRupees, true)} | Rest Rs. ${formatCurrency(deliveryBalanceRupees, true)} on Delivery)`;

    const waText = encodeURIComponent(
      `*🛒 BUY IT NOW ORDER & WHATSAPP VIDEO INSPECTION REQUEST*\n` +
      `----------------------------------------\n` +
      `💻 *Laptop:* ${laptop.title}\n` +
      `⚙️ *Specs:* ${laptop.processor || 'Intel Core i5'} | ${laptop.ramGb || 8}GB RAM | ${laptop.storageGb || 256}GB SSD | Grade ${laptop.grade || 'A'}\n` +
      `💰 *Total Price:* Rs. ${formatCurrency(priceRupees)}\n` +
      `💳 *Selected Payment:* ${paymentText}\n` +
      `📸 *Device Photos & Specs:* ${productUrl}\n\n` +
      `👤 *Customer Name:* ${buyerName}\n` +
      `📱 *Customer WhatsApp:* ${formattedPhone}\n` +
      `⏰ *Preferred Video Call Time:* ${preferredCallTime}\n\n` +
      `Hello Biztech team! I am placing this order. Please conduct a quick WhatsApp Video Call at my scheduled time to show me the physical condition & battery health before dispatch.`
    );

    // Open WhatsApp in new tab
    if (typeof window !== 'undefined') {
      window.open(`https://wa.me/918920829542?text=${waText}`, '_blank');
    }

    setIsSubmitting(false);
    onClose();

    // 6. Redirect to cart/checkout (or login if not authenticated)
    if (!isLoggedIn) {
      router.push(`/login?redirect=${encodeURIComponent(`/cart?payment=${selectedOption.toLowerCase()}`)}`);
    } else {
      router.push(`/cart?payment=${selectedOption.toLowerCase()}`);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 max-w-lg w-full shadow-2xl relative space-y-4 text-slate-900 dark:text-slate-100 animate-in zoom-in-95 duration-200 my-auto"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2 pt-1">
          <span className="text-2xl">🛒</span>
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Order Summary
          </h2>
        </div>

        {/* Order Summary Box */}
        <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 rounded-2xl p-3.5 sm:p-4 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span className="font-semibold text-slate-700 dark:text-slate-300">1 items in cart</span>
            <span className="truncate max-w-[210px] text-slate-500 text-[11px]">
              {laptop.title}
            </span>
          </div>

          <div className="flex items-baseline justify-between pt-2 border-t border-slate-200 dark:border-slate-700/80">
            <span className="text-xs font-bold text-slate-600 dark:text-slate-400">
              Cart Total
            </span>
            <span className="text-2xl font-black text-slate-900 dark:text-white font-mono">
              Rs. {formatCurrency(priceRupees)}
            </span>
          </div>
        </div>

        {/* Choose Payment Option */}
        <div className="space-y-2.5">
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              Choose Payment Option
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Select how you would like to pay for this order
            </p>
          </div>

          <div className="space-y-2">
            {/* Option 1: Full Payment */}
            <div
              onClick={() => setSelectedOption('FULL')}
              className={`p-3.5 sm:p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                selectedOption === 'FULL'
                  ? 'border-primary bg-primary/5 dark:bg-primary/10 shadow-sm'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-4 h-4 rounded-full border-2 mt-0.5 flex items-center justify-center shrink-0 ${
                      selectedOption === 'FULL'
                        ? 'border-primary'
                        : 'border-slate-400 dark:border-slate-600'
                    }`}
                  >
                    {selectedOption === 'FULL' && (
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    )}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-slate-900 dark:text-white leading-tight">
                      Full Payment
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Pay the entire amount now
                    </p>
                    <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-400 border border-amber-500/30">
                      <span>🎉</span>
                      <span>Now EMI Available on Biztech!</span>
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="font-bold text-sm sm:text-base text-slate-900 dark:text-white font-mono">
                    Rs. {formatCurrency(priceRupees)}
                  </span>
                </div>
              </div>
            </div>

            {/* Option 2: Partial Prepaid + COD */}
            <div
              onClick={() => setSelectedOption('PARTIAL')}
              className={`p-3.5 sm:p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                selectedOption === 'PARTIAL'
                  ? 'border-primary bg-primary/5 dark:bg-primary/10 shadow-sm'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-4 h-4 rounded-full border-2 mt-0.5 flex items-center justify-center shrink-0 ${
                    selectedOption === 'PARTIAL'
                      ? 'border-primary'
                      : 'border-slate-400 dark:border-slate-600'
                  }`}
                >
                  {selectedOption === 'PARTIAL' && (
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  )}
                </div>

                <div className="flex-1 space-y-1.5">
                  <div className="flex items-baseline justify-between">
                    <span className="font-bold text-sm text-slate-900 dark:text-white">
                      Partial Prepaid + COD
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Pay deposit now, rest on delivery
                  </p>

                  <div className="mt-2 p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 space-y-1 text-xs">
                    <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                      <span>Pay now (5% Deposit)</span>
                      <span className="font-mono font-bold">
                        Rs. {formatCurrency(depositRupees, true)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-[11px]">
                      <span>then Rs. {formatCurrency(deliveryBalanceRupees, true)} on delivery</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* WhatsApp Video Call Verification & Customer Details */}
        <div className="bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/60 rounded-2xl p-3.5 space-y-2.5">
          <div className="flex items-center gap-2">
            <span className="text-base">📹</span>
            <div>
              <h4 className="text-xs font-bold text-emerald-900 dark:text-emerald-300">
                Pre-Dispatch WhatsApp Video Inspection
              </h4>
              <p className="text-[11px] text-emerald-700 dark:text-emerald-400 leading-tight">
                Our technician will WhatsApp video call you to inspect screen, keyboard & battery health before dispatch.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
            {/* Phone */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                WhatsApp Mobile No. <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500">
                  +91
                </span>
                <input
                  type="tel"
                  maxLength={10}
                  value={customerPhone}
                  onChange={(e) => {
                    setCustomerPhone(e.target.value.replace(/\D/g, ''));
                    setPhoneError('');
                  }}
                  placeholder="98765 43210"
                  className={`w-full pl-10 pr-3 py-1.5 text-xs rounded-xl border bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 ${
                    phoneError
                      ? 'border-red-500 focus:ring-red-400'
                      : 'border-slate-300 dark:border-slate-700 focus:ring-emerald-500'
                  }`}
                />
              </div>
              {phoneError && (
                <p className="text-[10px] text-red-500 mt-0.5 font-medium">{phoneError}</p>
              )}
            </div>

            {/* Name */}
            <div>
              <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                Your Name
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Full Name"
                className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Preferred Call Time */}
          <div>
            <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1">
              <Clock className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
              <span>Preferred WhatsApp Video Call Time</span>
            </label>
            <select
              value={preferredCallTime}
              onChange={(e) => setPreferredCallTime(e.target.value)}
              className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="Next 15-30 Mins (Immediate)">⚡ Next 15-30 Mins (Immediate)</option>
              <option value="Today Afternoon (2:00 PM - 5:00 PM)">🕒 Today Afternoon (2:00 PM - 5:00 PM)</option>
              <option value="Today Evening (6:00 PM - 8:30 PM)">🌆 Today Evening (6:00 PM - 8:30 PM)</option>
              <option value="Tomorrow Morning (10:30 AM - 1:00 PM)">☀️ Tomorrow Morning (10:30 AM - 1:00 PM)</option>
              <option value="Tomorrow Afternoon (2:00 PM - 5:00 PM)">🌤️ Tomorrow Afternoon (2:00 PM - 5:00 PM)</option>
            </select>
          </div>
        </div>

        {/* Trust Badge */}
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 pt-0.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
          <span>100% Safe & Secure Checkout • 12-Month Hardware Warranty</span>
        </div>

        {/* Action Buttons: Continue & Cancel */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={handleContinue}
            className="w-full py-3 px-4 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95 flex items-center justify-center gap-1.5 disabled:opacity-50"
          >
            <span>{isSubmitting ? 'Processing...' : 'Continue'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 px-4 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs sm:text-sm transition-all"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}