'use client';

import React, { useState } from 'react';
import { X, CreditCard, ShieldCheck, CheckCircle2, ChevronRight, HelpCircle, Sparkles } from 'lucide-react';

export interface EmiModalProps {
  isOpen: boolean;
  onClose: () => void;
  priceRupees: number;
  productTitle: string;
}

interface BankEmiPlan {
  bankName: string;
  bankLogoText: string;
  noCostAvailable: boolean;
  plans: {
    tenureMonths: number;
    interestRatePercent: number;
    isNoCost: boolean;
  }[];
}

const POPULAR_BANKS: BankEmiPlan[] = [
  {
    bankName: 'HDFC Bank',
    bankLogoText: 'HDFC',
    noCostAvailable: true,
    plans: [
      { tenureMonths: 3, interestRatePercent: 0, isNoCost: true },
      { tenureMonths: 6, interestRatePercent: 0, isNoCost: true },
      { tenureMonths: 9, interestRatePercent: 14.5, isNoCost: false },
      { tenureMonths: 12, interestRatePercent: 15.0, isNoCost: false },
      { tenureMonths: 18, interestRatePercent: 15.0, isNoCost: false },
      { tenureMonths: 24, interestRatePercent: 15.0, isNoCost: false },
    ],
  },
  {
    bankName: 'ICICI Bank',
    bankLogoText: 'ICICI',
    noCostAvailable: true,
    plans: [
      { tenureMonths: 3, interestRatePercent: 0, isNoCost: true },
      { tenureMonths: 6, interestRatePercent: 0, isNoCost: true },
      { tenureMonths: 9, interestRatePercent: 14.0, isNoCost: false },
      { tenureMonths: 12, interestRatePercent: 14.5, isNoCost: false },
      { tenureMonths: 18, interestRatePercent: 15.0, isNoCost: false },
      { tenureMonths: 24, interestRatePercent: 15.0, isNoCost: false },
    ],
  },
  {
    bankName: 'State Bank of India (SBI)',
    bankLogoText: 'SBI',
    noCostAvailable: true,
    plans: [
      { tenureMonths: 3, interestRatePercent: 0, isNoCost: true },
      { tenureMonths: 6, interestRatePercent: 0, isNoCost: true },
      { tenureMonths: 9, interestRatePercent: 14.5, isNoCost: false },
      { tenureMonths: 12, interestRatePercent: 15.0, isNoCost: false },
      { tenureMonths: 24, interestRatePercent: 15.5, isNoCost: false },
    ],
  },
  {
    bankName: 'Axis Bank',
    bankLogoText: 'AXIS',
    noCostAvailable: true,
    plans: [
      { tenureMonths: 3, interestRatePercent: 0, isNoCost: true },
      { tenureMonths: 6, interestRatePercent: 0, isNoCost: true },
      { tenureMonths: 9, interestRatePercent: 14.5, isNoCost: false },
      { tenureMonths: 12, interestRatePercent: 15.0, isNoCost: false },
      { tenureMonths: 18, interestRatePercent: 15.0, isNoCost: false },
    ],
  },
  {
    bankName: 'Kotak Mahindra Bank',
    bankLogoText: 'KOTAK',
    noCostAvailable: false,
    plans: [
      { tenureMonths: 3, interestRatePercent: 13.5, isNoCost: false },
      { tenureMonths: 6, interestRatePercent: 14.0, isNoCost: false },
      { tenureMonths: 9, interestRatePercent: 14.5, isNoCost: false },
      { tenureMonths: 12, interestRatePercent: 15.0, isNoCost: false },
    ],
  },
  {
    bankName: 'Bajaj Finserv Insta EMI',
    bankLogoText: 'BAJAJ',
    noCostAvailable: true,
    plans: [
      { tenureMonths: 3, interestRatePercent: 0, isNoCost: true },
      { tenureMonths: 6, interestRatePercent: 0, isNoCost: true },
    ],
  },
];

export function EmiModal({ isOpen, onClose, priceRupees, productTitle }: EmiModalProps) {
  const [activeTab, setActiveTab] = useState<'NO_COST' | 'CREDIT_CARD' | 'CARDLESS'>('NO_COST');
  const [selectedBankIndex, setSelectedBankIndex] = useState(0);

  if (!isOpen) return null;

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-IN', {
      maximumFractionDigits: 0,
    }).format(Math.round(val));
  };

  // Monthly EMI Calculation Formula: E = P * r * (1 + r)^n / ((1 + r)^n - 1)
  const calculateEmi = (principal: number, annualRatePercent: number, months: number) => {
    if (annualRatePercent === 0) {
      const monthly = principal / months;
      return {
        monthlyEmi: monthly,
        totalInterest: 0,
        totalPayable: principal,
      };
    }
    const r = annualRatePercent / (12 * 100);
    const monthly = (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
    const totalPayable = monthly * months;
    const totalInterest = totalPayable - principal;
    return {
      monthlyEmi: monthly,
      totalInterest,
      totalPayable,
    };
  };

  const currentBank = POPULAR_BANKS[selectedBankIndex] || POPULAR_BANKS[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[110] flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 sm:p-7 max-w-2xl w-full shadow-2xl relative space-y-5 text-slate-900 dark:text-slate-100 animate-in zoom-in-95 duration-200 my-auto"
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

        {/* Modal Header */}
        <div>
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              EMI Options &amp; Plans
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1">
            Available on <strong>{productTitle}</strong> (Price: ₹{formatCurrency(priceRupees)})
          </p>
        </div>

        {/* Highlight Banner */}
        <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-300">
          <Sparkles className="w-5 h-5 shrink-0 text-amber-600 dark:text-amber-400" />
          <div>
            <span className="font-bold">🎉 No-Cost EMI Available!</span>
            <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
              Pay 0% interest on 3 &amp; 6 months tenures with eligible HDFC, ICICI, SBI, and Axis Bank cards.
            </p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 gap-2 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('NO_COST')}
            className={`pb-2.5 px-3 border-b-2 transition-all flex items-center gap-1.5 ${
              activeTab === 'NO_COST'
                ? 'border-primary text-primary'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <span>No Cost EMI (0%)</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold">
              Popular
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('CREDIT_CARD')}
            className={`pb-2.5 px-3 border-b-2 transition-all ${
              activeTab === 'CREDIT_CARD'
                ? 'border-primary text-primary'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Standard Credit Card EMI
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('CARDLESS')}
            className={`pb-2.5 px-3 border-b-2 transition-all ${
              activeTab === 'CARDLESS'
                ? 'border-primary text-primary'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
            }`}
          >
            Cardless &amp; Debit Card EMI
          </button>
        </div>

        {/* TAB 1: NO COST EMI */}
        {activeTab === 'NO_COST' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* 3 Months No Cost */}
              <div className="p-4 rounded-2xl border-2 border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-500/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    3 Months Tenure
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500 text-white">
                    0% Interest
                  </span>
                </div>
                <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">
                  ₹{formatCurrency(priceRupees / 3)}
                  <span className="text-xs font-normal text-slate-500 dark:text-slate-400">/mo</span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-0.5 border-t border-slate-200 dark:border-slate-800 pt-2">
                  <div className="flex justify-between">
                    <span>Total Interest:</span>
                    <strong className="text-emerald-600 dark:text-emerald-400">₹0 (Zero)</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Payable:</span>
                    <strong className="text-slate-800 dark:text-slate-200 font-mono">
                      ₹{formatCurrency(priceRupees)}
                    </strong>
                  </div>
                </div>
              </div>

              {/* 6 Months No Cost */}
              <div className="p-4 rounded-2xl border-2 border-emerald-500/30 bg-emerald-500/5 dark:bg-emerald-500/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    6 Months Tenure
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500 text-white">
                    0% Interest
                  </span>
                </div>
                <div className="text-2xl font-black text-slate-900 dark:text-white font-mono">
                  ₹{formatCurrency(priceRupees / 6)}
                  <span className="text-xs font-normal text-slate-500 dark:text-slate-400">/mo</span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 space-y-0.5 border-t border-slate-200 dark:border-slate-800 pt-2">
                  <div className="flex justify-between">
                    <span>Total Interest:</span>
                    <strong className="text-emerald-600 dark:text-emerald-400">₹0 (Zero)</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Payable:</span>
                    <strong className="text-slate-800 dark:text-slate-200 font-mono">
                      ₹{formatCurrency(priceRupees)}
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Supported Banks for No Cost */}
            <div className="bg-slate-50 dark:bg-slate-800/60 rounded-2xl p-3.5 border border-slate-200 dark:border-slate-700/60 text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-300 block mb-2">
                Eligible Banks for No-Cost EMI:
              </span>
              <div className="flex flex-wrap gap-2">
                {['HDFC Bank', 'ICICI Bank', 'SBI Cards', 'Axis Bank', 'Bajaj Finserv', 'OneCard'].map(
                  (b) => (
                    <span
                      key={b}
                      className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 font-semibold text-slate-800 dark:text-slate-200 text-[11px]"
                    >
                      {b}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CREDIT CARD EMI (Detailed Bank Table) */}
        {activeTab === 'CREDIT_CARD' && (
          <div className="space-y-3">
            {/* Bank Selector Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
              {POPULAR_BANKS.map((b, idx) => (
                <button
                  key={b.bankName}
                  type="button"
                  onClick={() => setSelectedBankIndex(idx)}
                  className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-colors ${
                    selectedBankIndex === idx
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {b.bankLogoText}
                </button>
              ))}
            </div>

            {/* Plans Table */}
            <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden max-h-64 overflow-y-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-slate-500 font-bold">
                  <tr>
                    <th className="p-2.5">Tenure</th>
                    <th className="p-2.5">Monthly EMI</th>
                    <th className="p-2.5">Interest (% p.a.)</th>
                    <th className="p-2.5 text-right">Total Payable</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {currentBank.plans.map((p) => {
                    const emi = calculateEmi(priceRupees, p.interestRatePercent, p.tenureMonths);
                    return (
                      <tr
                        key={p.tenureMonths}
                        className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                      >
                        <td className="p-2.5 font-bold text-slate-800 dark:text-slate-200">
                          {p.tenureMonths} Months
                          {p.isNoCost && (
                            <span className="ml-1.5 text-[9px] px-1.5 py-0.5 rounded bg-emerald-500 text-white font-bold">
                              No Cost
                            </span>
                          )}
                        </td>
                        <td className="p-2.5 font-black text-slate-900 dark:text-white font-mono">
                          ₹{formatCurrency(emi.monthlyEmi)}
                        </td>
                        <td className="p-2.5 text-slate-600 dark:text-slate-400">
                          {p.interestRatePercent === 0 ? '0% Free' : `${p.interestRatePercent}%`}
                        </td>
                        <td className="p-2.5 text-right font-mono font-semibold text-slate-700 dark:text-slate-300">
                          ₹{formatCurrency(emi.totalPayable)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: CARDLESS & DEBIT CARD EMI */}
        {activeTab === 'CARDLESS' && (
          <div className="space-y-3 text-xs">
            <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900 dark:text-white">
                  Bajaj Finserv Insta EMI Card
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  0% Interest
                </span>
              </div>
              <p className="text-slate-500 dark:text-slate-400">
                Split your purchase across 3 or 6 months with zero down-payment and zero interest. Select Bajaj Finserv at checkout.
              </p>
              <div className="font-mono text-sm font-bold text-slate-900 dark:text-white pt-1">
                From ₹{formatCurrency(priceRupees / 6)} /month
              </div>
            </div>

            <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-slate-900 dark:text-white">
                  HDFC &amp; ICICI Debit Card EMI
                </span>
                <span className="text-[10px] text-slate-500">Subject to Bank Eligibility</span>
              </div>
              <p className="text-slate-500 dark:text-slate-400">
                Avail instant debit card EMI directly from your bank account. Check your eligibility by sending SMS <code>MYHDFC</code> to <code>5676712</code>.
              </p>
            </div>
          </div>
        )}

        {/* How to Avail Steps */}
        <div className="bg-slate-100 dark:bg-slate-800/50 rounded-2xl p-3.5 space-y-2 text-xs">
          <div className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-primary" />
            <span>How to Avail EMI at Checkout:</span>
          </div>
          <ol className="list-decimal list-inside space-y-1 text-slate-600 dark:text-slate-400 text-[11px] leading-relaxed">
            <li>Click <strong>Buy It Now</strong> or proceed to Checkout from Cart.</li>
            <li>Select <strong>Full Payment</strong> and choose <strong>Razorpay</strong> as the payment method.</li>
            <li>On the payment popup, select <strong>EMI</strong> and choose your preferred bank and tenure.</li>
          </ol>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Bank-approved secure payment gateway</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="py-2 px-5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-all"
          >
            Got it, thanks
          </button>
        </div>
      </div>
    </div>
  );
}
