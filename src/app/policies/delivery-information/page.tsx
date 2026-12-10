import React from "react";
import { PolicyLayout } from "../policy-layout";
import { tokens } from "@/styles/tokens";
import { Truck, Clock, Package, ShieldCheck, RotateCcw, CreditCard, Headphones, CheckCircle2 } from "lucide-react";

export const metadata = {
  title: "Delivery Information | Neoatom Biztech Solutions",
  description:
    "Learn about Pan-India express delivery, safe shock-proof packaging, pre-dispatch testing, and tracking for certified refurbished laptops from Nehru Place, New Delhi.",
};

export default function DeliveryInformationPolicy() {
  return (
    <PolicyLayout title="Delivery Information" lastUpdated="November 2026">
      <div className="space-y-8">
        {/* Intro */}
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          At <strong>{tokens.brand.legalName}</strong> (<strong>Biztech</strong>), we ensure safe, prompt, and hassle-free delivery of certified refurbished laptops and MacBooks to any location across India. Our commitment is to ensure your device arrives in showroom-ready working condition, securely packaged, and on schedule—every single time.
        </p>

        {/* 1. Pan-India Delivery Coverage */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Truck className="w-5 h-5 text-primary" />
            <span>1. Pan-India Express Delivery Coverage</span>
          </h2>
          <p>
            We deliver to all major metropolitan centers, state capitals, Tier-2/Tier-3 towns, and remote postal zones across all 28 Indian States and 8 Union Territories. Whether you reside in Delhi-NCR, Mumbai, Bengaluru, Hyderabad, Chennai, Pune, Kolkata, Ahmedabad, Jaipur, or remote regions, our insured logistics network ensures your laptop reaches your doorstep safely.
          </p>
        </section>

        {/* 2. Estimated Delivery Timelines */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            <span>2. Estimated Delivery Timelines</span>
          </h2>
          <p>
            Once your order passes our final quality inspection and is handed over to our logistics partners (Blue Dart, Delhivery, DTDC, Xpressbees), transit durations are typically as follows:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold text-primary uppercase">Metro Cities</span>
              <p className="text-xl font-black text-slate-900 dark:text-white mt-1">2 – 5 Days</p>
              <p className="text-[11px] text-slate-500 mt-1">Delhi-NCR, Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata, Pune</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold text-primary uppercase">Tier 2 &amp; Tier 3</span>
              <p className="text-xl font-black text-slate-900 dark:text-white mt-1">4 – 7 Days</p>
              <p className="text-[11px] text-slate-500 mt-1">State capitals, district headquarters, and major industrial towns</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800">
              <span className="text-xs font-bold text-primary uppercase">Remote Locations</span>
              <p className="text-xl font-black text-slate-900 dark:text-white mt-1">5 – 9 Days</p>
              <p className="text-[11px] text-slate-500 mt-1">North-Eastern states, hilly regions, and island postal codes</p>
            </div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
            *Note: Delivery timelines are estimates and may occasionally experience minor delays due to adverse weather, festival volume surges, or regional holidays.
          </p>
        </section>

        {/* 3. Safe & Shock-Proof Packaging */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Package className="w-5 h-5 text-primary" />
            <span>3. Industrial Shock-Proof Protective Packaging</span>
          </h2>
          <p>
            Every refurbished laptop is packed using our multi-stage electronics safety protocol:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong>High-Density Air Bubble Cushioning:</strong> Absorbs drop impact and protects corners, screen hinges, and chassis.</li>
            <li><strong>Multi-Layer Corrugated Box:</strong> Heavy-gauge exterior box built specifically for transit safety.</li>
            <li><strong>Waterproof Outer Enclosure:</strong> Sealed moisture-barrier outer polywrap protecting against rain and humidity.</li>
            <li><strong>Tamper-Evident Security Seal:</strong> Visual security tape that makes unauthorized opening detectable immediately.</li>
          </ul>
        </section>

        {/* 4. Shipping Charges */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>4. Shipping Charges &amp; Transparency</span>
          </h2>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong>Free Delivery:</strong> Available on almost all prepaid laptop orders across India.</li>
            <li><strong>Remote Postal Codes:</strong> For select remote or heavy parcel shipments, nominal logistics charges may apply and will be transparently calculated at checkout before payment.</li>
          </ul>
        </section>

        {/* 5. 7-Day Replacement & Return Policy */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <RotateCcw className="w-5 h-5 text-amber-500" />
            <span>5. 7-Day Replacement &amp; Return Window</span>
          </h2>
          <p>
            If your laptop has any functional defect, technical failure, or arrives damaged during transit, you can conveniently request:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>7-Day Free Replacement:</strong> An identical or equivalent certified machine dispatched upon verification.</li>
            <li><strong>7-Day Return &amp; Full Refund:</strong> Complete reversal of your payment if replacement cannot be arranged.</li>
          </ul>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            *Please review our <a href="/policies/return-and-refund" className="text-primary underline">Refund &amp; Return Policy</a> for mandatory unboxing video requirements and terms.
          </p>
        </section>

        {/* 6. Cash on Delivery (COD) */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-primary" />
            <span>6. Cash on Delivery (COD) Availability</span>
          </h2>
          <p>
            Cash on Delivery is available across thousands of pin codes in India. If your pin code is eligible for courier cash handling, the COD option will automatically appear at checkout. Certain remote or non-serviceable postal codes may require prepaid checkout via UPI, Net Banking, or Credit/Debit Cards.
          </p>
        </section>

        {/* 7. Live Order Tracking */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Package className="w-5 h-5 text-primary" />
            <span>7. Real-Time Order Tracking</span>
          </h2>
          <p>
            As soon as your parcel is dispatched from our Nehru Place central hub, we communicate:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Your unique Airway Bill (AWB) Tracking ID</li>
            <li>Name of the assigned logistics partner (Blue Dart, Delhivery, DTDC, etc.)</li>
            <li>Direct live tracking URL sent via SMS, WhatsApp, and Email</li>
          </ul>
        </section>

        {/* 8. Pre-Dispatch Verification & Hardware Warranty */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" />
            <span>8. Pre-Dispatch Bench Protocol &amp; Warranty Inclusion</span>
          </h2>
          <p>
            Before any machine leaves our Nehru Place facility, our engineers:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Perform 40+ hardware diagnostics (CPU, RAM, SSD health, keyboard, webcam, ports, thermals).</li>
            <li>Install a fresh, genuine operating system (Windows 11 Pro or macOS) free of bloatware.</li>
            <li>Sanitize and clean chassis, screen, and keyboard using electronics-grade solutions.</li>
            <li>Enclose an official GST Tax Invoice and signed 3 to 12 Months Hardware Warranty Certificate.</li>
          </ul>
        </section>

        {/* 9. Customer Support Desk */}
        <section className="space-y-3 p-5 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800">
          <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Headphones className="w-4 h-4 text-primary" />
            <span>Delivery Helpdesk &amp; Support Contact</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            For shipment updates, address changes, or delivery queries, contact our Nehru Place support desk:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs pt-1">
            <p><strong>Phone:</strong> {tokens.brand.phone}</p>
            <p><strong>Email:</strong> {tokens.brand.email}</p>
            <p><strong>Hours:</strong> Mon–Sat: 9:30 AM – 6:00 PM IST</p>
          </div>
        </section>
      </div>
    </PolicyLayout>
  );
}
