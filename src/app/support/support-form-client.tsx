"use client";

import React, { useState, useEffect } from "react";
import { Wrench, CheckCircle2, MessageCircle, ExternalLink, ArrowRight, ShieldCheck, Clock } from "lucide-react";
import { useUserAuth } from "@/lib/user-auth-context";

export function SupportFormClient() {
  const { isLoggedIn, user } = useUserAuth();

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderNumber, setOrderNumber] = useState("");
  const [category, setCategory] = useState("WARRANTY");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [unboxingVideoUrl, setUnboxingVideoUrl] = useState("");

  const [loading, setLoading] = useState(false);
  const [ticketResult, setTicketResult] = useState<any | null>(null);
  const [whatsAppUrl, setWhatsAppUrl] = useState<string>("");

  // Autofill if logged in
  useEffect(() => {
    if (isLoggedIn && user) {
      if (user.name && !customerName) setCustomerName(user.name);
      if (user.email && !customerEmail) setCustomerEmail(user.email);
      if (user.phone && !customerPhone) setCustomerPhone(user.phone.replace(/^\+91\s*/, ''));
    }
  }, [isLoggedIn, user]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/support/ticket", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone: customerPhone.startsWith("+91") ? customerPhone : `+91 ${customerPhone}`,
          orderNumber,
          category,
          subject,
          message,
          unboxingVideoUrl,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setTicketResult(data.ticket);

        const categoryLabels: Record<string, string> = {
          WARRANTY: "Hardware Warranty Claim",
          RETURN_REPLACEMENT: "7-Day Replacement / Return Request",
          TRANSIT_DAMAGE: "Transit Damage Claim",
          BATTERY_CHARGER: "Battery & Charger Troubleshooting",
          GENERAL: "RAM / SSD Upgrade Inquiry",
        };

        const categoryName = categoryLabels[category] || category;
        const formattedTicketNumber = data.ticket.ticketNumber || `TKT-${Date.now()}`;

        // Construct pre-filled WhatsApp message
        const waText = encodeURIComponent(
          `*🛠️ BIZTECH SUPPORT & WARRANTY TICKET - #${formattedTicketNumber}*\n` +
          `----------------------------------------\n` +
          `👤 *Customer Name:* ${customerName}\n` +
          `📱 *WhatsApp Number:* +91 ${customerPhone.replace(/\D/g, '')}\n` +
          `✉️ *Email:* ${customerEmail}\n` +
          `📦 *Order / Serial:* ${orderNumber || 'N/A'}\n` +
          `🏷️ *Category:* ${categoryName}\n` +
          `📌 *Issue Subject:* ${subject}\n\n` +
          `📝 *Problem Details:*\n${message}\n\n` +
          (unboxingVideoUrl ? `🎥 *Video Link:* ${unboxingVideoUrl}\n\n` : '') +
          `Hello Biztech Support Desk! I have submitted this ticket. Please connect with me to troubleshoot and assist with resolution.`
        );

        const waLink = `https://wa.me/918920829542?text=${waText}`;
        setWhatsAppUrl(waLink);

        // Automatically open WhatsApp in new tab
        if (typeof window !== "undefined") {
          window.open(waLink, "_blank");
        }
      } else {
        alert(data.error || "Failed to create support ticket.");
      }
    } catch {
      alert("Network error submitting ticket.");
    } finally {
      setLoading(false);
    }
  };

  if (ticketResult) {
    return (
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 text-center shadow-lg space-y-4">
        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
            Ticket #{ticketResult.ticketNumber} Successfully Created
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-1">
            Redirecting to WhatsApp Support
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto leading-relaxed">
            Your support request has been logged in our system. A direct WhatsApp conversation has been initiated with our engineering desk at Nehru Place.
          </p>
        </div>

        {/* WhatsApp Button */}
        {whatsAppUrl && (
          <div className="pt-2">
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all active:scale-95"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat with Support Engineer on WhatsApp</span>
              <ExternalLink className="w-3.5 h-3.5 ml-1" />
            </a>
          </div>
        )}

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400">
          <p>Support Hours: Monday – Saturday, 10:00 AM – 6:00 PM IST</p>
          <button
            onClick={() => {
              setTicketResult(null);
              setMessage("");
              setSubject("");
            }}
            className="mt-3 text-primary hover:underline font-bold text-xs"
          >
            ← Raise Another Ticket
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm text-xs">
      <div className="flex items-center justify-between gap-2 mb-1">
        <h3 className="text-base font-black text-slate-900 dark:text-white">
          Open a Warranty &amp; Support Request
        </h3>
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
          <MessageCircle className="w-3.5 h-3.5" />
          <span>Direct WhatsApp Assist</span>
        </span>
      </div>
      <p className="text-slate-500 dark:text-slate-400 mb-6">
        Submit your issue details below. Your ticket will be logged in our system and directly connected to our technician on WhatsApp.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Your Full Name *
            </label>
            <input
              type="text"
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Full Name"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              WhatsApp Phone Number *
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500">
                +91
              </span>
              <input
                type="tel"
                required
                maxLength={10}
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value.replace(/\D/g, ''))}
                placeholder="98765 43210"
                className="w-full pl-11 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              placeholder="name@domain.com"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Order Number / Laptop Model (Optional)
            </label>
            <input
              type="text"
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="e.g. BTZ-ORD-9021 or ThinkPad T480"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary font-mono"
            />
          </div>
        </div>

        <div>
          <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
            Category of Support *
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
          >
            <option value="WARRANTY" className="dark:bg-slate-900">🛡️ Hardware Warranty Claim (Internal Component Issue)</option>
            <option value="RETURN_REPLACEMENT" className="dark:bg-slate-900">🔄 7-Day Replacement / Return Request</option>
            <option value="BATTERY_CHARGER" className="dark:bg-slate-900">⚡ Battery or Charging Adapter Problem</option>
            <option value="TRANSIT_DAMAGE" className="dark:bg-slate-900">📦 Transit Damage Claim (Video Required)</option>
            <option value="GENERAL" className="dark:bg-slate-900">🚀 RAM / SSD Upgrade Inquiry</option>
          </select>
        </div>

        <div>
          <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
            Subject *
          </label>
          <input
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Brief summary of the issue (e.g. Battery not holding charge / RAM upgrade inquiry)"
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
            Detailed Description of Hardware Symptoms *
          </label>
          <textarea
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Please specify when the issue started and troubleshooting steps already attempted..."
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
            Link to Unboxing / Diagnostic Video (Optional, Google Drive / YouTube)
          </label>
          <input
            type="url"
            value={unboxingVideoUrl}
            onChange={(e) => setUnboxingVideoUrl(e.target.value)}
            placeholder="https://drive.google.com/..."
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 rounded-2xl bg-primary hover:bg-primary-hover text-white font-bold text-xs shadow-md transition-all mt-4 flex items-center justify-center gap-2"
        >
          <MessageCircle className="w-4 h-4" />
          <span>{loading ? "Registering Support Ticket..." : "Submit Ticket & Connect on WhatsApp"}</span>
        </button>
      </form>
    </div>
  );
}
