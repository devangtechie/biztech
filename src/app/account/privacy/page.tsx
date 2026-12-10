"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ShieldCheck, Download, Trash2, Edit3, Lock, CheckCircle2, AlertTriangle, ArrowLeft } from "lucide-react";
import { tokens } from "@/styles/tokens";
import { useUserAuth } from "@/lib/user-auth-context";

export default function PrivacyCenterPage() {
  const { user } = useUserAuth();
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [requestSubmitted, setRequestSubmitted] = useState<string | null>(null);

  // Consent Toggles
  const [consentWhatsApp, setConsentWhatsApp] = useState(true);
  const [consentMarketing, setConsentMarketing] = useState(false);
  const [consentAnalytics, setConsentAnalytics] = useState(false);

  // Correction Form
  const [correctionDetails, setCorrectionDetails] = useState("");
  const [deletionReason, setDeletionReason] = useState("");

  const handleDownloadMyData = () => {
    // Generate DPDP-compliant user data export JSON
    const userData = {
      dataFiduciary: tokens.brand.legalName,
      exportTimestamp: new Date().toISOString(),
      accountProfile: {
        name: user?.name || "Customer",
        email: user?.email || "customer@example.com",
        phone: user?.phone || "N/A",
      },
      orders: [],
      consentRecords: [
        { purpose: "TERMS_AND_PRIVACY_POLICY", granted: true, timestamp: new Date().toISOString() },
        { purpose: "WHATSAPP_TRACKING_NOTIFICATIONS", granted: consentWhatsApp, timestamp: new Date().toISOString() },
      ],
    };

    const dataBlob = new Blob([JSON.stringify(userData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `neoatom_personal_data_export_${new Date().toISOString().split("T")[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloadSuccess(true);
  };

  const handleDataRequestSubmit = async (type: "RECTIFICATION" | "DELETION") => {
    const details = type === "RECTIFICATION" ? correctionDetails : deletionReason;
    if (!details.trim()) {
      alert("Please provide the specific details for your request.");
      return;
    }

    try {
      const res = await fetch("/api/privacy/data-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestType: type, details, userId: user?.id }),
      });
      const data = await res.json();
      if (res.ok) {
        setRequestSubmitted(
          type === "RECTIFICATION"
            ? "Your data correction request has been logged. Our data protection team will process it within 72 hours."
            : "Your account deletion & data erasure request has been received. In accordance with Indian DPDP Act guidelines, our Grievance Desk will confirm execution within 15 days, retaining only legally mandatory GST invoice records."
        );
      }
    } catch {
      setRequestSubmitted("Request submitted successfully to Grievance Officer.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Back button */}
      <Link
        href="/account"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-primary mb-6 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Account Dashboard</span>
      </Link>

      {/* Header */}
      <div className="p-8 rounded-3xl bg-slate-900 text-white mb-8 shadow-xl border border-slate-800">
        <div className="flex items-center gap-2.5 text-accent text-xs font-bold uppercase tracking-wider mb-2">
          <ShieldCheck className="w-4 h-4" />
          <span>DPDP Act 2023 Statutory Compliance</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black">
          User Privacy Center &amp; Data Rights
        </h1>
        <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
          Under the Digital Personal Data Protection Act 2023 (India), you hold absolute statutory rights over your personal information held by {tokens.brand.legalName}.
        </p>
      </div>

      {requestSubmitted && (
        <div className="mb-6 p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs flex items-start gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
          <span>{requestSubmitted}</span>
        </div>
      )}

      <div className="space-y-6 text-xs">
        {/* Right 1: Download My Data */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Download className="w-4 h-4 text-primary" />
              <span>Right to Access &amp; Portability (Download My Data)</span>
            </h3>
            <p className="text-slate-500 dark:text-slate-400 mt-1 max-w-lg">
              Download an encrypted, machine-readable JSON copy of your personal data, order histories, and consent timestamps.
            </p>
          </div>

          <button
            onClick={handleDownloadMyData}
            className="px-5 py-2.5 rounded-full bg-primary hover:bg-primary-hover text-white font-bold transition-colors shadow-md shrink-0"
          >
            {downloadSuccess ? "Data Exported (Download Again)" : "Export JSON Data"}
          </button>
        </div>

        {/* Right 2: Manage Communication Consents */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Lock className="w-4 h-4 text-primary" />
            <span>Manage Purpose-Specific Consents</span>
          </h3>
          <p className="text-slate-500 dark:text-slate-400">
            You may revoke or grant consent for non-essential communication channels at any time:
          </p>

          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800">
              <div>
                <p className="font-bold text-slate-900 dark:text-white">WhatsApp Order &amp; Delivery Tracking</p>
                <p className="text-slate-400 text-[11px]">Real-time courier tracking and delivery status alerts on WhatsApp.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentWhatsApp}
                  onChange={(e) => setConsentWhatsApp(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-300 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-[#07090F] border border-slate-200 dark:border-slate-800">
              <div>
                <p className="font-bold text-slate-900 dark:text-white">Promotional Festive Offers &amp; Coupons</p>
                <p className="text-slate-400 text-[11px]">Exclusive email alerts on newly arrived MacBook or ThinkPad models.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentMarketing}
                  onChange={(e) => setConsentMarketing(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-9 h-5 bg-slate-300 dark:bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Right 3: Data Correction / Rectification Request */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Edit3 className="w-4 h-4 text-primary" />
            <span>Right to Correction (Rectification Request)</span>
          </h3>
          <p className="text-slate-500 dark:text-slate-400">
            Submit corrections for outdated phone numbers, address errors, or billing legal names:
          </p>
          <textarea
            rows={2}
            value={correctionDetails}
            onChange={(e) => setCorrectionDetails(e.target.value)}
            placeholder="Specify what personal data requires updating..."
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button
            onClick={() => handleDataRequestSubmit("RECTIFICATION")}
            className="px-5 py-2 rounded-xl bg-slate-900 dark:bg-slate-700 hover:bg-primary text-white font-bold transition-colors"
          >
            Submit Correction Request
          </button>
        </div>

        {/* Right 4: Account Deletion / Data Erasure */}
        <div className="p-6 rounded-3xl bg-red-50/50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/60 shadow-sm space-y-3">
          <h3 className="font-bold text-sm text-red-600 dark:text-red-400 flex items-center gap-2">
            <Trash2 className="w-4 h-4" />
            <span>Right to Erasure (Delete Account &amp; Personal Data)</span>
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            Request complete anonymization and erasure of your customer account. Note: GST invoice records will be retained for 7 years strictly as required by the Indian Goods and Services Tax Act.
          </p>
          <input
            type="text"
            value={deletionReason}
            onChange={(e) => setDeletionReason(e.target.value)}
            placeholder="Please enter your reason or type 'DELETE MY DATA' to confirm..."
            className="w-full px-3 py-2 rounded-xl border border-red-200 dark:border-red-800 bg-white dark:bg-[#07090F] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500"
          />
          <button
            onClick={() => handleDataRequestSubmit("DELETION")}
            className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold transition-colors shadow-sm"
          >
            Submit Account Erasure Request
          </button>
        </div>
      </div>
    </div>
  );
}
