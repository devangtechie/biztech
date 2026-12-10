import React from "react";
import { PolicyLayout } from "../policy-layout";
import { tokens } from "@/styles/tokens";
import { ShieldCheck, Clock, CheckCircle2, XCircle, Video, Wrench, Battery, Zap, HelpCircle, PhoneCall } from "lucide-react";

export const metadata = {
  title: "Warranty Policy for Refurbished Laptops | Neoatom Biztech Solutions",
  description:
    "Official Warranty Policy for certified refurbished laptops and MacBooks from Neoatom Biztech Solutions. 3 to 12 months coverage, battery warranty, claim process, and exclusions.",
};

export default function WarrantyPolicy() {
  return (
    <PolicyLayout title="Warranty Policy for Refurbished Laptops" lastUpdated="November 2026">
      <div className="space-y-8">
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          At <strong>{tokens.brand.legalName}</strong> (<strong>Biztech</strong>), we are committed to providing reliable, top-tier certified refurbished laptops and MacBooks. Every machine passes our rigorous 40+ point quality diagnostic benchmark and is protected by a transparent, dependable service warranty to give you complete peace of mind after your purchase.
        </p>

        {/* 1. Warranty Coverage Overview */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>1. Comprehensive Hardware Warranty Coverage</span>
          </h2>
          <p>
            All refurbished devices sold by Biztech carry an inclusive hardware service warranty of <strong>3 to 12 months</strong>, as specified on the individual product listing and the accompanying GST Tax Invoice.
          </p>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800 space-y-2">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">What is Covered:</h3>
            <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
              <li>Internal hardware components (Motherboard, RAM, SSD, Processor, internal ports, Wi-Fi card).</li>
              <li>Display panel defects not caused by external accidental impact (flickering, vertical lines, backlight failure).</li>
              <li>Internal speakers, integrated webcam, trackpad, and keyboard switches.</li>
              <li>Battery and power adapter (as governed by specific component warranty timelines).</li>
              <li>Latent manufacturing or component-level hardware failures emerging under standard operational use.</li>
            </ul>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            📌 This warranty guarantees that your refurbished laptop operates smoothly and reliably under normal business, educational, or everyday computational conditions.
          </p>
        </section>

        {/* 2. Warranty Duration Table */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            <span>2. Standard Warranty Duration Schedule</span>
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100 dark:bg-[#0B1220] border-b border-slate-200 dark:border-slate-800 font-bold text-slate-800 dark:text-slate-200">
                  <th className="p-3">Product Category</th>
                  <th className="p-3">Warranty Term</th>
                  <th className="p-3">Operational Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">Business Laptops (Dell, HP, Lenovo)</td>
                  <td className="p-3 font-bold text-primary">Up to 12 Months</td>
                  <td className="p-3 text-slate-500 dark:text-slate-400">Starts automatically upon conclusion of 7-day return window.</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">Apple MacBooks (Air &amp; Pro)</td>
                  <td className="p-3 font-bold text-primary">6 Months</td>
                  <td className="p-3 text-slate-500 dark:text-slate-400">Calculated from the official GST Tax Invoice date.</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">Internal Laptop Battery</td>
                  <td className="p-3 font-bold text-primary">3 Months</td>
                  <td className="p-3 text-slate-500 dark:text-slate-400">Guaranteed minimum 90 minutes continuous backup under normal load.</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">Power Charger &amp; Adapter Cable</td>
                  <td className="p-3 font-bold text-primary">1 Month</td>
                  <td className="p-3 text-slate-500 dark:text-slate-400">Covers internal transformer failure or charging breakdown.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            🔹 Extended hardware warranty plans (2 to 3 years) are available for select corporate and student models upon request.
          </p>
        </section>

        {/* 3. Exclusions: What is NOT Covered */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <XCircle className="w-5 h-5 text-red-500" />
            <span>3. What is NOT Covered Under Warranty</span>
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Warranty is strictly voided and does not apply to:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
            <li>Physical, cosmetic, or drop damage (chassis cracks, broken hinges, dents, scratched screen panels).</li>
            <li>Liquid spills, moisture corrosion, or chemical exposure on motherboards or keyboards.</li>
            <li>Burnt, short-circuited, or charred electronics resulting from power surges, faulty wall sockets, or non-certified chargers.</li>
            <li>Unauthorized repairs, third-party component replacement, or soldering by non-Biztech technicians.</li>
            <li>Removal, tampering, or alteration of serial number labels or tamper-evident warranty holographic stickers.</li>
            <li>Software errors, computer malware/viruses, operating system corruption, or third-party BIOS flashing.</li>
            <li>Normal cosmetic wear and tear expected from refurbished electronics.</li>
          </ul>
        </section>

        {/* 4. Mandatory Unboxing Video for Transit Claims */}
        <section className="space-y-3 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30">
          <h2 className="text-sm font-bold text-amber-900 dark:text-amber-300 flex items-center gap-2">
            <Video className="w-4 h-4 text-amber-500" />
            <span>4. Mandatory Unboxing Video for Shipping Damage Claims</span>
          </h2>
          <p className="text-xs text-amber-800 dark:text-amber-200">
            For any transit-related damage, cracked display out of the box, or missing accessories, an unedited unboxing video recorded continuously from the sealed parcel is mandatory and must be shared with customer support within 24 hours of delivery. Claims submitted without an unboxing video will not be accepted.
          </p>
        </section>

        {/* 5. How to File a Warranty Claim */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Wrench className="w-5 h-5 text-primary" />
            <span>5. How to File a Warranty Claim (RMA)</span>
          </h2>
          <p>
            If you encounter any technical difficulty during your active warranty term:
          </p>
          <div className="space-y-2 text-xs">
            <p><strong>Step 1: Contact Support Desk</strong></p>
            <p className="text-slate-600 dark:text-slate-300">
              Reach out via Phone/WhatsApp (<strong>{tokens.brand.phone}</strong>) or Email (<strong>{tokens.brand.email}</strong>).
            </p>
            <p><strong>Step 2: Share Required Documentation</strong></p>
            <ul className="list-disc pl-5 space-y-0.5 text-slate-600 dark:text-slate-300">
              <li>Order ID and copy of GST Tax Invoice</li>
              <li>Device Serial Number (visible on base chassis or in BIOS)</li>
              <li>Clear description accompanied by short diagnostic photos or video showing the symptom</li>
            </ul>
            <p><strong>Step 3: Engineering Diagnosis &amp; Dispatch</strong></p>
            <p className="text-slate-600 dark:text-slate-300">
              Our hardware engineers will troubleshoot remotely. If in-lab service is required, an RMA ticket is generated and the device is sent to our service center in Nehru Place, New Delhi.
            </p>
          </div>
        </section>

        {/* 6. Warranty Resolution Hierarchy */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-primary" />
            <span>6. Warranty Resolution Options</span>
          </h2>
          <p>Upon bench inspection at our Nehru Place facility, we will execute one of the following:</p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs">
            <li><strong>Component Repair:</strong> High-precision component-level restoration by certified micro-soldering technicians.</li>
            <li><strong>Part Replacement:</strong> Substitution of faulty RAM, SSD, screen, or battery with verified OEM parts.</li>
            <li><strong>Unit Replacement:</strong> If a motherboard failure cannot be stabilized, an identical or equivalent certified model is provided (subject to inventory).</li>
            <li><strong>Pro-Rata Refund:</strong> If an equivalent machine cannot be provided, a fair refund is issued based on remaining warranty and inspection.</li>
          </ul>
        </section>

        {/* 7. Battery & Charger Specific Terms */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Battery className="w-5 h-5 text-primary" />
            <span>7. Battery &amp; Charger Specific Warranty Terms</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800 text-xs space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Battery className="w-4 h-4 text-emerald-600" /> Battery Warranty (3 Months)
              </h3>
              <ul className="list-disc pl-4 space-y-1 text-slate-600 dark:text-slate-300">
                <li>Guaranteed minimum 90 minutes continuous backup under normal test workload.</li>
                <li>Battery health at sale certified at 75% or higher.</li>
                <li><em>Not Covered:</em> Swelling caused by overheating, physical trauma, or natural gradual degradation after 3 months.</li>
              </ul>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800 text-xs space-y-2">
              <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-500" /> Charger &amp; Adapter (1 Month)
              </h3>
              <ul className="list-disc pl-4 space-y-1 text-slate-600 dark:text-slate-300">
                <li>Covers total charging failure or internal circuit transformer breakdown.</li>
                <li><em>Not Covered:</em> Pinched or sliced wires, burnt connectors, surge burns, or third-party electrical damage.</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 8. Service Turnaround Timelines */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            <span>8. Service Turnaround Timelines</span>
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-xs">
            <li><strong>Minor Repairs &amp; Part Swaps (RAM, SSD, Battery, OS):</strong> Completed within <strong>3 to 7 working days</strong>.</li>
            <li><strong>Major Motherboard / Logic Board Repairs:</strong> Completed within <strong>7 to 14 working days</strong> (subject to specialized OEM chip availability).</li>
          </ul>
        </section>

        {/* 9. Contact Information */}
        <section className="space-y-3 p-5 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800">
          <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-primary" />
            <span>9. Warranty Desk &amp; Technical Support</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            For warranty queries, RMA submissions, or diagnostics, contact our Nehru Place team:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs pt-1">
            <p><strong>Support Helpline:</strong> {tokens.brand.phone}</p>
            <p><strong>Service Email:</strong> {tokens.brand.email}</p>
            <p><strong>Service Hours:</strong> Mon–Sat: 9:30 AM – 6:00 PM IST</p>
          </div>
          <p className="text-[11px] text-slate-500 pt-1">
            Nehru Place Technical Lab • Transparent Terms • Certified Reliable Hardware
          </p>
        </section>
      </div>
    </PolicyLayout>
  );
}
