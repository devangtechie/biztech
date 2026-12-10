import React from "react";
import { PolicyLayout } from "../policy-layout";
import { tokens } from "@/styles/tokens";
import { RotateCcw, Video, ShieldAlert, CheckCircle2, AlertTriangle, Building2, CreditCard, Ban, PhoneCall } from "lucide-react";

export const metadata = {
  title: "Refund & Return Policy for Refurbished Laptops | Neoatom Biztech Solutions",
  description:
    "Official 7-Day Refund and Return Policy for certified refurbished laptops and MacBooks from Neoatom Biztech Solutions. Unboxing video rules, 10% restocking fee, and refund terms.",
};

export default function ReturnAndRefundPolicy() {
  return (
    <PolicyLayout title="Refund and Return Policy for Refurbished Laptops" lastUpdated="November 2026">
      <div className="space-y-8">
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          At <strong>{tokens.brand.legalName}</strong> (<strong>Biztech</strong>), we want you to purchase certified refurbished laptops and MacBooks with absolute confidence. This policy details how replacements, returns, and refunds operate for all devices ordered from our website or Nehru Place showroom.
        </p>

        {/* 1. Warranty Coverage Summary */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            <span>1. Baseline Warranty Coverage</span>
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>All Biztech certified refurbished laptops include a comprehensive <strong>3 to 12 Months Hardware Warranty</strong>, as specified on the product page and GST invoice.</li>
            <li>Warranty covers technical, component, and motherboard service issues occurring under normal usage.</li>
            <li>Warranty expressly <em>does not cover</em> physical impact damage, liquid spills, cracked screens, electrical surge burns, or unauthorized third-party tampering.</li>
          </ul>
        </section>

        {/* 2. Mandatory Unboxing Video Rule */}
        <section className="space-y-3 p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30">
          <h2 className="text-lg font-bold text-amber-900 dark:text-amber-300 flex items-center gap-2">
            <Video className="w-5 h-5 text-amber-500" />
            <span>2. Mandatory Unboxing Video 📹 (Crucial Requirement)</span>
          </h2>
          <p className="text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
            To ensure zero dispute regarding courier mishandling, transit damage, or missing accessories, customers are required to record a single continuous, unedited unboxing video from the moment the sealed courier carton is opened.
          </p>
          <div className="text-xs space-y-1.5 text-amber-900 dark:text-amber-200">
            <p><strong>The video must clearly demonstrate:</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li>The unopened outer package showing the shipping label and tamper seal</li>
              <li>The continuous cutting of the tape and opening of the box</li>
              <li>The laptop being lifted out, all exterior angles, and serial number tag</li>
              <li>All enclosed accessories (power adapter, power cable, warranty card)</li>
            </ul>
          </div>
          <div className="p-3 rounded-xl bg-white dark:bg-[#07090F] border border-amber-500/30 text-xs">
            <p className="font-bold text-red-600 dark:text-red-400">
              ⚠️ Strict Policy: For broken, dented, transit-damaged, or wrong items, the unboxing video must be submitted within 24 hours of delivery. Without a valid unboxing video, courier transit claims or missing item claims cannot be accepted.
            </p>
          </div>
        </section>

        {/* 3. 7-Day Return Eligibility */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <RotateCcw className="w-5 h-5 text-primary" />
            <span>3. Return Eligibility Window (Within 7 Days)</span>
          </h2>
          <p>
            You may request an immediate replacement or full refund within <strong>7 calendar days</strong> of courier delivery if:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>The laptop arrives defective, fails basic diagnostic testing, or exhibits hardware malfunction</li>
            <li>The device arrived physically damaged during courier transit (verified by unboxing video)</li>
            <li>The wrong product, brand, processor, or specification was delivered vs your confirmed order</li>
            <li>Core advertised hardware components (webcam, Wi-Fi, display panel, keyboard) fail to function out of the box</li>
          </ul>
        </section>

        {/* 4. Change of Mind / Not Meeting Expectations */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <span>4. Change of Mind / Preference Returns</span>
          </h2>
          <p>
            If you wish to return a perfectly functional laptop because it does not match your subjective cosmetic preferences or expectations:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>The return request must be formally initiated within <strong>7 days of delivery</strong>.</li>
            <li>The machine must be completely unused (aside from initial power-on inspection).</li>
            <li>The laptop must be in its original delivered condition with original packaging, charger, power cord, and GST tax invoice.</li>
            <li><strong className="text-primary">A 10% restocking &amp; courier fee</strong> will be deducted from the refund to cover insured reverse shipping and re-certification diagnostics.</li>
          </ul>
        </section>

        {/* 5. Condition Required for Returns */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-primary" />
            <span>5. Condition Required for Return Acceptance</span>
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>The laptop must show zero user-induced physical damage, scratches, dents, or liquid residue.</li>
            <li>The original packaging, charger, power cord, warranty card, and GST invoice must be returned together.</li>
            <li>Internal hardware tamper-evident stickers must remain 100% intact and unaltered.</li>
            <li>Personal user accounts (iCloud, Apple ID, Microsoft Account, BitLocker, BIOS passwords) must be completely signed out and cleared before return.</li>
          </ul>
        </section>

        {/* 6. Return Process Options */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Building2 className="w-5 h-5 text-primary" />
            <span>6. Two Convenient Return Channels</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-primary" /> Option A: Nehru Place Hub Drop-Off
              </h3>
              <ul className="mt-2 text-xs space-y-1 text-slate-600 dark:text-slate-300">
                <li>Contact customer support to generate an RMA Ticket.</li>
                <li>Visit our service facility at Nehru Place, New Delhi.</li>
                <li>Instant on-spot technical inspection and expedited resolution.</li>
                <li>Original tax invoice and matching serial number mandatory.</li>
              </ul>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
                <RotateCcw className="w-4 h-4 text-primary" /> Option B: Doorstep Reverse Courier Pickup
              </h3>
              <ul className="mt-2 text-xs space-y-1 text-slate-600 dark:text-slate-300">
                <li>Reverse pickup arranged from your address where serviceable.</li>
                <li>Insured courier partner generates digital Airway Bill (AWB) proof.</li>
                <li>Free return shipping for manufacturing/transit defects.</li>
                <li>10% restocking/courier fee applies solely on change-of-mind cases.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 7. Refund Timelines & Payment Modes */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-primary" />
            <span>7. Technical Inspection &amp; Refund Processing</span>
          </h2>
          <p>
            Refunds are released exclusively after our Nehru Place engineering team completes verification of the returned hardware:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong>Refund Initiation:</strong> Within <strong>7 working days</strong> following arrival and diagnostic clearance at our lab.</li>
            <li><strong>Credit Timeline:</strong> <strong>7 to 15 working days</strong> to reflect in your bank account, depending on your card issuer or banking institution.</li>
            <li><strong>Mode of Refund:</strong> Reversal to original payment source (UPI / Card / Net Banking via Razorpay) or direct NEFT/IMPS Bank Transfer. Refunds are issued exclusively to the individual named on the original invoice.</li>
          </ul>
        </section>

        {/* 8. 100% Full Refund Situations */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>8. Situations Eligible for 100% Full Refund</span>
          </h2>
          <p>You are guaranteed a 100% complete refund without deductions if:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>The product suffered transit damage upon arrival (verified via unboxing video)</li>
            <li>The device arrived DOA (Dead On Arrival) or with fatal motherboard defects</li>
            <li>An incorrect model was dispatched and an identical replacement is out of stock</li>
          </ul>
        </section>

        {/* 9. Non-Eligible Situations */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Ban className="w-5 h-5 text-red-500" />
            <span>9. Items Not Eligible for Return or Refund</span>
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Laptops subjected to drops, cracks, physical trauma, or liquid spills post-delivery</li>
            <li>Devices operated beyond basic diagnostic testing or with software tampering/OS corruption</li>
            <li>Packages returned missing original chargers, power cords, or GST invoices</li>
            <li>Laptops with missing, torn, or breached internal warranty stickers</li>
            <li>Claims submitted beyond the 7-day delivery threshold</li>
          </ul>
        </section>

        {/* 10. Order Cancellation Policy */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-primary" />
            <span>10. Order Cancellation by Company</span>
          </h2>
          <p>
            Biztech reserves the right to cancel an order prior to dispatch if:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>The selected unit fails pre-dispatch stress testing and no equivalent replacement is in stock</li>
            <li>The delivery postal code is non-serviceable by all insured courier carriers</li>
            <li>Incomplete, fraudulent, or unverifiable address details are provided</li>
            <li>In all such instances, 100% of the paid amount is immediately reversed to your source account.</li>
          </ul>
        </section>

        {/* 11. Support Desk */}
        <section className="space-y-3 p-5 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800">
          <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-primary" />
            <span>11. Facing an Issue? Contact Our Claims Desk</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            If you encounter any problem with your laptop, contact our customer desk within 48 hours of delivery:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs pt-1">
            <p><strong>Support Helpline:</strong> {tokens.brand.phone}</p>
            <p><strong>Claims Email:</strong> {tokens.brand.email}</p>
            <p><strong>Desk Hours:</strong> Monday – Saturday, 9:30 AM – 6:00 PM IST</p>
          </div>
          <p className="text-[11px] text-slate-500 pt-1">
            Fair • Transparent • Hassle-Free Certified Refurbished Service
          </p>
        </section>
      </div>
    </PolicyLayout>
  );
}
