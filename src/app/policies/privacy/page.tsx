import React from "react";
import { PolicyLayout } from "../policy-layout";
import { tokens } from "@/styles/tokens";
import { ShieldCheck, Lock, UserCheck, Eye, Cookie, Database, RefreshCw, FileText, PhoneCall } from "lucide-react";

export const metadata = {
  title: "Privacy Policy for Refurbished Laptop Buyers | Neoatom Biztech Solutions",
  description:
    "Official Privacy Policy of Neoatom Biztech Solutions. Digital Personal Data Protection Act (DPDP Act 2023) compliance, customer data security, cookies, and user rights.",
};

export default function PrivacyPolicy() {
  return (
    <PolicyLayout title="Privacy Policy for Refurbished Laptop Buyers" lastUpdated="November 2026">
      <div className="space-y-8">
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Your personal privacy is of paramount importance to <strong>{tokens.brand.legalName}</strong> (brand name: <strong>Biztech</strong>). This Privacy Policy explains transparently how we collect, utilize, process, and safeguard your personal information when you browse our storefront ({tokens.brand.website}) or order certified refurbished laptops and MacBooks from us. By accessing our platform, you consent to the data practices described in this policy, fully aligned with the <strong>Digital Personal Data Protection Act, 2023 (DPDP Act, India)</strong>.
        </p>

        {/* 1. Information We Collect */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Database className="w-5 h-5 text-primary" />
            <span>1. Information We Collect</span>
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            We adhere strictly to the principle of data minimization, collecting solely the data required to facilitate purchases, deliver hardware, and provide warranty support:
          </p>
          <div className="space-y-2 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white">a) Personal &amp; Contact Details</h3>
              <p className="text-slate-600 dark:text-slate-300 mt-0.5">
                Full name, 10-digit mobile number, email address, physical delivery address, and postal PIN code. For business clients, company legal name and GSTIN for tax invoice input.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white">b) Payment Information (Zero Storage)</h3>
              <p className="text-slate-600 dark:text-slate-300 mt-0.5">
                UPI, Net Banking, and Card transactions are processed directly on PCI-DSS certified gateway infrastructure (Razorpay). Biztech does not store or process complete credit card numbers, CVV codes, or bank passwords on our servers.
              </p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-slate-900 dark:text-white">c) Technical &amp; Device Information</h3>
              <p className="text-slate-600 dark:text-slate-300 mt-0.5">
                IP address, device operating system, browser type, pages viewed, and session cookies. This telemetry is anonymized and used solely to ensure stable storefront performance.
              </p>
            </div>
          </div>
        </section>

        {/* 2. How Your Information Is Used */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <UserCheck className="w-5 h-5 text-primary" />
            <span>2. Purpose and Usage of Collected Information</span>
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Your personal information is used exclusively for legitimate business operational purposes:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
            <li>Processing, packing, and dispatching your refurbished laptop orders</li>
            <li>Generating official 18% GST tax invoices and warranty certificates</li>
            <li>Sending automated SMS, WhatsApp, and email order tracking links and status alerts</li>
            <li>Coordinating technical diagnostics, live video demo appointments, and warranty service requests</li>
            <li>Preventing fraudulent orders, unauthorized bot attacks, and chargeback scams</li>
            <li>Sending occasional product updates or coupon codes (only if opted-in; unsubscribe available anytime)</li>
          </ul>
          <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            🔒 Uncompromising Promise: Your personal contact details are never sold, rented, leased, or traded to third-party marketing brokers.
          </p>
        </section>

        {/* 3. Sharing of Information */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Eye className="w-5 h-5 text-primary" />
            <span>3. Authorized Sharing with Operational Partners</span>
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            We share relevant data strictly with trusted service providers necessary to fulfill your order:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
            <li><strong>Logistics &amp; Courier Carriers (Blue Dart, Delhivery, DTDC, Xpressbees):</strong> Name, shipping address, and phone number to execute physical delivery and doorstep reverse pickup.</li>
            <li><strong>Payment Gateways (Razorpay):</strong> Transaction amount, order ID, and contact details to generate secure tokenized payment requests.</li>
            <li><strong>Internal Certified Technicians:</strong> Order hardware details, reported defects, and contact numbers to diagnose and resolve warranty claims.</li>
            <li><strong>Law Enforcement &amp; Regulatory Authorities:</strong> Only when legally mandated by statutory notices under Indian law.</li>
          </ul>
        </section>

        {/* 4. Data Security & Storage Architecture */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Lock className="w-5 h-5 text-primary" />
            <span>4. Security Protocols &amp; Data Safeguards</span>
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
            <li><strong>SSL / TLS 1.3 Encryption:</strong> All communications between your browser and our servers are encrypted.</li>
            <li><strong>Database Protection:</strong> Sensitive records are stored behind firewall isolation with salted hashing and role-based access control (RBAC).</li>
            <li><strong>Regular Vulnerability Audits:</strong> Periodic security monitoring to detect and patch potential cyber threats.</li>
          </ul>
        </section>

        {/* 5. Cookies & Tracking Technology */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Cookie className="w-5 h-5 text-primary" />
            <span>5. Cookies &amp; Local Storage</span>
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            We utilize essential and operational cookies to:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
            <li>Maintain your active shopping cart items across sessions</li>
            <li>Remember light/dark mode visual display preferences</li>
            <li>Accelerate page load speeds through browser caching</li>
          </ul>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            You may disable non-essential cookies at any time via your browser settings without affecting core browsing functionality.
          </p>
        </section>

        {/* 6. User Rights Under DPDP Act 2023 */}
        <section className="space-y-3 p-4 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>6. Your Rights Under DPDP Act 2023 (Data Principals)</span>
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Under Indian personal data protection law, you hold actionable statutory rights:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-300">
            <li><strong>Right to Access:</strong> Request a complete summary of personal records maintained by Biztech.</li>
            <li><strong>Right to Rectification:</strong> Request correction of inaccurate, outdated, or incomplete contact/shipping details.</li>
            <li><strong>Right to Erasure (Right to be Forgotten):</strong> Request deletion of your user account and personal history (subject only to mandatory 7-year GST taxation retention laws).</li>
            <li><strong>Right to Withdraw Consent:</strong> Unsubscribe from promotional messages at any time by contacting our privacy desk.</li>
          </ul>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            To exercise any of these rights, email us at <a href={`mailto:${tokens.brand.email}`} className="text-primary underline">{tokens.brand.email}</a>.
          </p>
        </section>

        {/* 7. External Links & Children's Privacy */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            <span>7. External Links &amp; Age Eligibility</span>
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Our platform may provide outgoing links to logistics tracking portals (Blue Dart, Delhivery) or manufacturer specifications (Dell, HP, Lenovo). We do not control and are not responsible for the privacy practices of external web domains. Our storefront is intended for individuals aged 18 and above; we do not knowingly solicit personal data from minors without parental or guardian authorization.
          </p>
        </section>

        {/* 8. Updates to this Policy */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <RefreshCw className="w-5 h-5 text-primary" />
            <span>8. Policy Revisions</span>
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            We review and update this Privacy Policy periodically to reflect regulatory adjustments and technological enhancements. Any revisions will be published immediately on this page with an updated &quot;Last Updated&quot; timestamp.
          </p>
        </section>

        {/* 9. Contact & Grievance Redressal */}
        <section className="space-y-3 p-5 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800">
          <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-primary" />
            <span>9. Data Protection Officer &amp; Privacy Contact</span>
          </h3>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            For questions, data access requests, or privacy concerns, contact our designated privacy desk:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs pt-1">
            <p><strong>Privacy Helpline:</strong> {tokens.brand.phone}</p>
            <p><strong>Privacy Email:</strong> {tokens.brand.email}</p>
            <p><strong>Support Hours:</strong> Mon–Sat: 9:30 AM – 6:00 PM IST</p>
          </div>
          <p className="text-[11px] text-slate-500 pt-1">
            {tokens.brand.legalName} • Nehru Place, New Delhi - 110019, India
          </p>
        </section>
      </div>
    </PolicyLayout>
  );
}
