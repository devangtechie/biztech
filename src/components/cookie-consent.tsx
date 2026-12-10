"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ShieldCheck, Cookie, X } from "lucide-react";

export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [analyticsConsent, setAnalyticsConsent] = useState(false);

  useEffect(() => {
    try {
      const consent = localStorage.getItem("neoatom_cookie_consent");
      if (!consent) {
        setShowBanner(true);
      }
    } catch {}
  }, []);

  const acceptAll = () => {
    try {
      localStorage.setItem(
        "neoatom_cookie_consent",
        JSON.stringify({
          essential: true,
          analytics: true,
          marketing: true,
          timestamp: new Date().toISOString(),
        })
      );
    } catch {}
    setShowBanner(false);
  };

  const rejectNonEssential = () => {
    try {
      localStorage.setItem(
        "neoatom_cookie_consent",
        JSON.stringify({
          essential: true,
          analytics: false,
          marketing: false,
          timestamp: new Date().toISOString(),
        })
      );
    } catch {}
    setShowBanner(false);
  };

  const saveCustom = () => {
    try {
      localStorage.setItem(
        "neoatom_cookie_consent",
        JSON.stringify({
          essential: true,
          analytics: analyticsConsent,
          marketing: false,
          timestamp: new Date().toISOString(),
        })
      );
    } catch {}
    setShowBanner(false);
    setShowPreferences(false);
  };

  if (!showBanner) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-6 bg-slate-900/95 text-white backdrop-blur-md border-t border-slate-800 shadow-2xl">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="flex items-start gap-3 max-w-3xl">
          <Cookie className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div className="text-xs text-slate-300 leading-relaxed">
            <p className="font-bold text-white text-sm">
              Your Privacy & Cookie Choices (DPDP Act 2023)
            </p>
            <p className="mt-1">
              We use strictly essential cookies for secure shopping, theme preferences, and cart persistence. With your consent, we also use anonymized telemetry to improve our storefront performance. We never sell your personal data. Read our{" "}
              <Link href="/policies/privacy" className="text-primary underline hover:text-white">
                Privacy &amp; Cookie Policy
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0 w-full lg:w-auto">
          <button
            onClick={acceptAll}
            className="flex-1 lg:flex-none px-4 py-2 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-colors"
          >
            Accept All
          </button>
          <button
            onClick={rejectNonEssential}
            className="flex-1 lg:flex-none px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-colors"
          >
            Reject Non-Essential
          </button>
          <button
            onClick={() => setShowPreferences(!showPreferences)}
            className="flex-1 lg:flex-none px-4 py-2 rounded-xl border border-slate-700 hover:border-slate-500 text-slate-400 text-xs font-bold transition-colors"
          >
            Preferences
          </button>
        </div>
      </div>

      {showPreferences && (
        <div className="max-w-7xl mx-auto mt-4 pt-4 border-t border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/60">
            <div>
              <p className="font-bold text-white">Strictly Necessary Cookies</p>
              <p className="text-[11px] text-slate-400">Required for authentication, security and cart functions.</p>
            </div>
            <span className="text-[10px] bg-slate-700 text-slate-300 px-2 py-0.5 rounded font-mono">Always Active</span>
          </div>

          <div className="flex items-center justify-between p-3 rounded-lg bg-slate-800/60">
            <div>
              <p className="font-bold text-white">Anonymized Performance Metrics</p>
              <p className="text-[11px] text-slate-400">Helps us monitor site speed and page responsiveness.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={analyticsConsent}
                onChange={(e) => setAnalyticsConsent(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-slate-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <div className="col-span-full flex justify-end">
            <button
              onClick={saveCustom}
              className="px-4 py-1.5 rounded-lg bg-primary text-white text-xs font-bold"
            >
              Save Preferences
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
