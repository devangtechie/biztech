import React from "react";
import { PolicyLayout } from "../policy-layout";
import { tokens } from "@/styles/tokens";
import { Truck, ShieldCheck, Clock, PackageCheck, AlertCircle, RefreshCw, FileText, PhoneCall } from "lucide-react";

export const metadata = {
  title: "Shipping & Delivery Policy for Refurbished Laptops | Neoatom Biztech Solutions",
  description:
    "Official Shipping and Delivery Policy for refurbished laptops and MacBooks from Neoatom Biztech Solutions. Pan-India courier transit, free shipping terms, and damage protocol.",
};

export default function ShippingAndDeliveryPolicy() {
  return (
    <PolicyLayout title="Shipping & Delivery Policy for Refurbished Laptops" lastUpdated="November 2026">
      <div className="space-y-8">
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          At <strong>{tokens.brand.legalName}</strong> (<strong>Biztech</strong>), we strive to make your refurbished laptop buying experience seamless, transparent, and completely worry-free. This Shipping &amp; Delivery Policy outlines how your certified laptop or MacBook is inspected, packaged, dispatched, and delivered safely across India.
        </p>

        {/* 1. Pan-India Delivery */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Truck className="w-5 h-5 text-primary" />
            <span>1. Pan-India Delivery Coverage</span>
          </h2>
          <p>
            We ship to all major cities, commercial centers, Tier-2/Tier-3 towns, and remote postal areas across India. Once your order is confirmed, our Nehru Place engineering team conducts full pre-dispatch diagnostics before handing the consignment to our insured courier partners.
          </p>
        </section>

        {/* 2. Transit Durations & Delivery Estimates */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            <span>2. Shipping Time &amp; Delivery Estimates</span>
          </h2>
          <p>
            Delivery duration depends primarily on your geographic location and courier connectivity:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong>Delhi NCR (Local Hub):</strong> 1 to 2 business days. Same-day dispatch for orders confirmed before 1:00 PM IST.</li>
            <li><strong>Metro Cities (Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata, Pune, Ahmedabad):</strong> 2 to 5 business days via express air courier.</li>
            <li><strong>Tier 2 &amp; Tier 3 Cities:</strong> 4 to 7 business days.</li>
            <li><strong>Remote &amp; Border Regions:</strong> 5 to 9 business days.</li>
          </ul>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            <em>Disclaimer:</em> Timelines are approximate. Unexpected logistical delays may occasionally arise due to adverse weather conditions, highway blockades, national holidays, or regional courier hub bottlenecks.
          </p>
        </section>

        {/* 3. Order Processing Protocol */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <PackageCheck className="w-5 h-5 text-primary" />
            <span>3. Order Processing &amp; Quality Benchmark (1–2 Days)</span>
          </h2>
          <p>
            All laptop orders are processed within <strong>1 to 2 business days</strong>. During this window, your device undergoes our multi-point pre-flight checklist:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Motherboard, RAM, and SSD read/write diagnostic stress testing</li>
            <li>Clean operating system setup (Windows 11 Pro or macOS)</li>
            <li>Display backlight, pixel integrity, and keyboard key testing</li>
            <li>Electronics-grade chassis cleaning and sanitization</li>
            <li>Serial number logging and GST Tax Invoice generation</li>
            <li>Multi-layer protective packaging and tamper-evident sealing</li>
          </ul>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Orders received on Sundays or gazetted public holidays are processed on the subsequent working day.
          </p>
        </section>

        {/* 4. Shipping Charges */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>4. Shipping Charges</span>
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong>Free Shipping:</strong> Standard delivery is 100% free on almost all laptop orders across India.</li>
            <li><strong>Special Postal Zones:</strong> In rare cases involving remote pincodes or heavy corporate consignments, a minimal logistics surcharge may apply and is visibly itemized during checkout before payment.</li>
          </ul>
        </section>

        {/* 5. Packaging & Safety Guarantee */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <PackageCheck className="w-5 h-5 text-primary" />
            <span>5. Packaging &amp; Transit Safety Protocol</span>
          </h2>
          <p>
            We treat refurbished business machines with utmost technical care. Every order is packed with:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Heavy antistatic bubble-wrap cushioning shielding against shocks</li>
            <li>Corrugated multi-ply cardboard box engineered to prevent crush damage</li>
            <li>Waterproof protective outer shrink-wrap shielding against rain/dust</li>
            <li>Tamper-proof holographic security sealing tape across all openings</li>
          </ul>
        </section>

        {/* 6. Order Tracking */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            <span>6. Live Order Tracking</span>
          </h2>
          <p>
            Immediately upon courier collection, we dispatch:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Courier Partner Name (Blue Dart, Delhivery, DTDC, Xpressbees, Speed Post)</li>
            <li>Airway Bill (AWB) Tracking ID</li>
            <li>Direct live tracking link accessible on phone and desktop</li>
          </ul>
        </section>

        {/* 7. Delivery Attempts & Customer Availability */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-primary" />
            <span>7. Delivery Attempts Protocol</span>
          </h2>
          <p>
            Our logistics partners make up to <strong>3 consecutive delivery attempts</strong>. If the consignee is unreachable, the address is incorrect, or the delivery is refused without prior intimation, the parcel will be routed back to our Nehru Place fulfillment center. Re-dispatch charges may apply for incorrect addresses provided by the customer.
          </p>
        </section>

        {/* 8. Cash on Delivery (COD) */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            <span>8. Cash on Delivery (COD) Rules</span>
          </h2>
          <p>
            COD availability is governed by our courier partners&apos; cash-collection reach. Eligible pin codes show COD at checkout. For high-value enterprise laptops or non-serviceable pincodes, prepaid payment via Razorpay (UPI, Credit/Debit Cards, Net Banking) is required.
          </p>
        </section>

        {/* 9. Delayed or Lost Shipments */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-500" />
            <span>9. Delayed or Lost Shipments</span>
          </h2>
          <p>
            If your parcel appears stalled or delayed beyond standard estimates:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Contact our support team immediately at <strong>{tokens.brand.phone}</strong> or <strong>{tokens.brand.email}</strong>.</li>
            <li>Our dedicated logistics coordinator will raise an emergency ticket with courier management.</li>
            <li>If an in-transit parcel is confirmed lost by the courier, we will immediately arrange an equivalent replacement or a 100% full refund.</li>
          </ul>
        </section>

        {/* 10. Damaged Product on Arrival */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-500" />
            <span>10. Damaged Product Upon Arrival (Mandatory Unboxing Video)</span>
          </h2>
          <p>
            If the outer parcel shows severe structural crushing or tears:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong>Refuse Acceptance:</strong> You may reject delivery and note &quot;Damaged Outer Box&quot; on the courier proof of delivery.</li>
            <li><strong>Mandatory Unboxing Video:</strong> If accepted, record an unedited, continuous video showing the sealed package, shipping label, opening of the box, and laptop condition.</li>
            <li><strong>Report Within 24 Hours:</strong> Share photos and the unboxing video with our support team within 24 hours of delivery. Verified claims are covered under our 7-day replacement guarantee.</li>
          </ul>
        </section>

        {/* 11. Reverse Return Shipping */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-primary" />
            <span>11. Return &amp; Replacement Shipping Logistics</span>
          </h2>
          <p>
            When a return or replacement is approved under our 7-day policy:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Our support desk coordinates an insured reverse courier pickup directly from your address.</li>
            <li>A digital Return Airway Bill (AWB) is shared as pickup confirmation.</li>
            <li>For manufacturing or out-of-the-box defects, return shipping is covered by us. For change-of-mind returns, a 10% restocking/courier fee applies.</li>
          </ul>
        </section>

        {/* 12. Support Desk */}
        <section className="space-y-3 p-5 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800">
          <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-primary" />
            <span>12. Contact Logistics &amp; Shipping Desk</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs pt-1">
            <p><strong>Phone:</strong> {tokens.brand.phone}</p>
            <p><strong>Email:</strong> {tokens.brand.email}</p>
            <p><strong>Support Hours:</strong> Mon–Sat: 9:30 AM – 6:00 PM IST</p>
          </div>
          <p className="text-[11px] text-slate-500 pt-1">
            Fast Delivery • Insured Transit • Dependable Nehru Place Refurbishment
          </p>
        </section>
      </div>
    </PolicyLayout>
  );
}
