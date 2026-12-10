import React from "react";
import { PolicyLayout } from "../policy-layout";
import { tokens } from "@/styles/tokens";
import { ShieldCheck, FileText, CheckCircle2, AlertTriangle, Scale, Lock, Laptop, PhoneCall } from "lucide-react";

export const metadata = {
  title: "Terms of Service for Refurbished Laptop Buyers | Neoatom Biztech Solutions",
  description:
    "Official Terms of Service for buyers of certified refurbished laptops, MacBooks, and workstations from Neoatom Biztech Solutions, Nehru Place, New Delhi.",
};

export default function TermsAndConditionsPolicy() {
  return (
    <PolicyLayout title="Terms of Service for Refurbished Laptop Buyers" lastUpdated="November 2026">
      <div className="space-y-8">
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Welcome to <strong>{tokens.brand.legalName}</strong> (brand name: <strong>Biztech</strong>). By accessing or using our website ({tokens.brand.website}) or purchasing any certified refurbished laptop, desktop, or MacBook from us, you agree to comply with and be bound by the following Terms of Service. Please review them carefully prior to placing an order.
        </p>

        {/* 1. General */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            <span>1. General Framework &amp; Operating Policies</span>
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
            <li>Biztech specializes in certified refurbished commercial enterprise laptops, workstations, and Apple MacBooks.</li>
            <li>By using our platform or completing a purchase, you agree to all associated operational policies:
              <ul className="list-circle pl-5 mt-1 space-y-0.5">
                <li><a href="/policies/warranty" className="text-primary underline">Warranty Policy</a></li>
                <li><a href="/policies/return-and-refund" className="text-primary underline">Refund &amp; Return Policy</a></li>
                <li><a href="/policies/shipping-and-delivery" className="text-primary underline">Shipping &amp; Delivery Policy</a></li>
                <li><a href="/policies/delivery-information" className="text-primary underline">Delivery Information</a></li>
                <li><a href="/policies/privacy" className="text-primary underline">Privacy Policy</a></li>
              </ul>
            </li>
            <li>Biztech reserves the right to amend, update, or modify these Terms of Service at any time without prior individual notice. Continued use of the website constitutes acceptance of revised terms.</li>
          </ul>
        </section>

        {/* 2. Product Information & Refurbishment Standard */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Laptop className="w-5 h-5 text-primary" />
            <span>2. Refurbished Product Classification &amp; Quality</span>
          </h2>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
            <li>All items sold on this website are <strong>certified refurbished</strong>, pre-owned business machines—not factory brand-new units.</li>
            <li>Product studio photographs are representations of the model series. Minor cosmetic signs of previous corporate use (light scuffs or micro-scratches on outer casings) may be present, consistent with the assigned Grade (Grade A+ Like New, Grade A Excellent, Grade B Very Good).</li>
            <li>Every machine undergoes our rigorous <strong>40+ point technical diagnostic check</strong>:
              <ul className="list-circle pl-5 mt-1 space-y-0.5">
                <li>Full motherboard and CPU stress testing</li>
                <li>RAM read/write verification and SSD health assessment (minimum 85%+ life)</li>
                <li>Display backlight, panel clarity, and webcam verification</li>
                <li>Keyboard switches, trackpad, and internal ports testing</li>
                <li>Battery load benchmark (minimum 90 minutes backup guaranteed)</li>
                <li>Fresh genuine OS installation (Windows 11 Pro or macOS)</li>
              </ul>
            </li>
          </ul>
        </section>

        {/* 3. Pricing & Payment Security */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Lock className="w-5 h-5 text-primary" />
            <span>3. Pricing, GST &amp; Payment Security</span>
          </h2>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
            <li>All prices listed on the storefront are denominated in Indian National Rupees (₹ INR) and include all applicable Goods and Services Tax (GST).</li>
            <li>Prices are subject to real-time adjustments based on component markets and inventory availability.</li>
            <li>We accept secure payments via Razorpay: UPI (Google Pay, PhonePe, Paytm), Debit Cards, Credit Cards, Net Banking, and select Wallets.</li>
            <li>Cash on Delivery (COD) is supported for eligible postal codes where courier cash collection is available.</li>
            <li>Biztech does not capture, process, or store complete card credentials or bank passwords. Any suspected fraudulent transaction will lead to instant order cancellation and reporting to authorities.</li>
          </ul>
        </section>

        {/* 4. Order Confirmation & Fulfillment */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            <span>4. Order Confirmation &amp; Cancellation Rights</span>
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
            <li>Upon successful payment, an automated confirmation message and email containing your Order Number is generated.</li>
            <li>Biztech reserves the right to cancel orders prior to courier handover in events involving:
              <ul className="list-circle pl-5 mt-1 space-y-0.5">
                <li>Unavailability of stock or failure of pre-dispatch stress testing</li>
                <li>Non-serviceability of the delivery address by all insured logistics carriers</li>
                <li>Incomplete or unverifiable shipping details</li>
              </ul>
            </li>
            <li>In any such cancellation, 100% of the paid funds will be promptly refunded to the source account.</li>
          </ul>
        </section>

        {/* 5. Shipping & Transit Responsibility */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" />
            <span>5. Shipping &amp; Transit Logistics</span>
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            We provide Pan-India express delivery through leading insured couriers. Normal delivery timelines span 2 to 7 working days depending on distance and tier. Direct live tracking information is provided once the parcel leaves our Nehru Place hub. Transit delays arising from climatic disruptions, natural disasters, or courier network strikes remain outside our direct control, but our support team will assist in escalating tracking issues.
          </p>
        </section>

        {/* 6. Hardware Warranty */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>6. Comprehensive Hardware Warranty</span>
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Every laptop is backed by an inclusive <strong>3 to 12 Months Hardware Warranty</strong> covering non-physical motherboard and internal component defects. Physical drops, cracked panels, liquid ingress, surge burns, unauthorized tampering, and software corruption are strictly excluded. Full details are codified in our <a href="/policies/warranty" className="text-primary underline">Warranty Policy</a>.
          </p>
        </section>

        {/* 7. 7-Day Return & Replacement */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Scale className="w-5 h-5 text-primary" />
            <span>7. 7-Day Return &amp; Refund Window</span>
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Customers may request replacement or refund within 7 days of delivery for defective, broken, or mismatched units. Claims for shipping damage or missing items strictly require a continuous unboxing video filmed during unboxing. A 10% restocking/courier fee applies solely on discretionary change-of-mind returns. Full guidelines are governed by our <a href="/policies/return-and-refund" className="text-primary underline">Refund &amp; Return Policy</a>.
          </p>
        </section>

        {/* 8. Acceptable Website Usage */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <span>8. Acceptable Use of Website</span>
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
            <li>Users agree not to scrape, copy, republish, or duplicate storefront media, text, or database records without prior written consent.</li>
            <li>Users shall not engage in automated bot scraping, unauthorized server probing, or transaction spoofing.</li>
            <li>Violations of cybersecurity or intellectual property provisions may result in termination of service and referral to cybercrime authorities.</li>
          </ul>
        </section>

        {/* 9. Limitation of Liability & Data Backup Warning */}
        <section className="space-y-3 p-4 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span>9. Limitation of Liability &amp; Data Backup Obligation</span>
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Biztech and its directors shall not be held liable for any indirect, incidental, punitive, or consequential damages resulting from hardware downtime.
          </p>
          <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-200">
            <strong>CRITICAL DATA BACKUP NOTICE:</strong> Customers are solely responsible for maintaining secondary backups of all personal files, work documents, and software keys. Biztech is not responsible for data loss occurring due to hardware failure, operating system crash, or during service lab repairs. Always backup your storage before dispatching any unit for service or return.
          </div>
        </section>

        {/* 10. Intellectual Property Rights */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Scale className="w-5 h-5 text-primary" />
            <span>10. Nominative Intellectual Property Use</span>
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            All registered third-party trademarks, brand names, series designations, and logos (including Apple, MacBook, macOS, Retina, Dell, Latitude, XPS, Precision, HP, EliteBook, ZBook, Lenovo, ThinkPad, Intel, AMD, Nvidia) belong exclusively to their respective corporate trademark holders. Biztech operates as an independent refurbisher and reseller; references to OEM marks are employed solely under nominative fair-use doctrine to identify hardware compatibility and technical model specifications.
          </p>
        </section>

        {/* 11. Governing Law & Contact */}
        <section className="space-y-3 p-5 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800">
          <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-primary" />
            <span>11. Legal Jurisdiction &amp; Customer Support</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            These Terms of Service are governed by the laws of India. Any legal disputes arising out of website usage or commercial transactions shall fall under the exclusive jurisdiction of the competent courts in <strong>New Delhi, Delhi, India</strong>.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs pt-1">
            <p><strong>Customer Helpline:</strong> {tokens.brand.phone}</p>
            <p><strong>Legal Email:</strong> {tokens.brand.email}</p>
            <p><strong>Office Hours:</strong> Mon–Sat: 9:30 AM – 6:00 PM IST</p>
          </div>
          <p className="text-[11px] text-slate-500 pt-1">
            {tokens.brand.legalName} • {tokens.brand.address.line1}, {tokens.brand.address.area}, {tokens.brand.address.city}, India
          </p>
        </section>
      </div>
    </PolicyLayout>
  );
}
