"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Video, Calendar, Clock, User, Phone, Mail, FileText } from "lucide-react";

export function BookDemoForm({ laptops }: { laptops: any[] }) {
  const [selectedLaptopId, setSelectedLaptopId] = useState(laptops[0]?.id || "");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [scheduledDate, setScheduledDate] = useState("");
  const [scheduledTimeSlot, setScheduledTimeSlot] = useState("11:30 AM");
  const [customerNotes, setCustomerNotes] = useState("");
  const [userConsentGiven, setUserConsentGiven] = useState(true);

  const [loading, setLoading] = useState(false);
  const [confirmedMeeting, setConfirmedMeeting] = useState<any | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/video-meetings/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerPhone,
          customerEmail,
          laptopId: selectedLaptopId,
          scheduledDate: scheduledDate || new Date().toISOString().split("T")[0],
          scheduledTimeSlot,
          customerNotes,
          userConsentGiven,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setConfirmedMeeting(data.meeting);
      } else {
        alert(data.error || "Booking failed. Please try another slot.");
      }
    } catch {
      alert("Network error booking demo call.");
    } finally {
      setLoading(false);
    }
  };

  if (confirmedMeeting) {
    return (
      <div className="p-8 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 mx-auto flex items-center justify-center">
          <Check className="w-8 h-8" />
        </div>
        <span className="text-xs font-bold uppercase tracking-wider text-primary">
          Demo Meeting Confirmed
        </span>
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">
          We&apos;re Excited to Show You the Laptop!
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          We have generated your private, unguessable meeting room and sent details to WhatsApp ({customerPhone}) and Email ({customerEmail}).
        </p>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#07090F] text-xs text-left border border-slate-200 dark:border-slate-800 space-y-2">
          <p><strong>Meeting Room Token:</strong> <span className="font-mono text-primary font-bold">{confirmedMeeting.meetingToken}</span></p>
          <p><strong>Scheduled Time:</strong> {new Date(confirmedMeeting.scheduledAt).toLocaleString("en-IN")}</p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
          <Link
            href={`/meet/${confirmedMeeting.meetingToken}`}
            className="px-6 py-3 rounded-full bg-primary hover:bg-primary-hover text-white font-bold text-xs shadow-md"
          >
            Enter Demo Room Pre-Join
          </Link>
          <button
            onClick={() => setConfirmedMeeting(null)}
            className="px-6 py-3 rounded-full border border-slate-200 dark:border-slate-800 text-xs font-bold text-slate-700 dark:text-slate-300"
          >
            Book Another Slot
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-xs">
      <div>
        <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
          Select Laptop to Inspect *
        </label>
        <select
          value={selectedLaptopId}
          onChange={(e) => setSelectedLaptopId(e.target.value)}
          className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white font-medium focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
        >
          {laptops.map((l) => (
            <option key={l.id} value={l.id} className="dark:bg-slate-900">
              {l.title} (₹{(l.sellingPricePaise / 100).toLocaleString("en-IN")})
            </option>
          ))}
        </select>
      </div>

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
            placeholder="e.g. Vikram Sharma"
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
            WhatsApp Phone Number *
          </label>
          <input
            type="tel"
            required
            pattern="[6-9][0-9]{9}"
            value={customerPhone}
            onChange={(e) => setCustomerPhone(e.target.value)}
            placeholder="10-digit number"
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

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

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Date *
            </label>
            <input
              type="date"
              required
              value={scheduledDate}
              onChange={(e) => setScheduledDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
              className="w-full px-2 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Time (IST) *
            </label>
            <select
              value={scheduledTimeSlot}
              onChange={(e) => setScheduledTimeSlot(e.target.value)}
              className="w-full px-2 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
            >
              <option value="10:30 AM" className="dark:bg-slate-900">10:30 AM</option>
              <option value="11:30 AM" className="dark:bg-slate-900">11:30 AM</option>
              <option value="02:00 PM" className="dark:bg-slate-900">02:00 PM</option>
              <option value="03:30 PM" className="dark:bg-slate-900">03:30 PM</option>
              <option value="05:00 PM" className="dark:bg-slate-900">05:00 PM</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
          Special inspection notes (Optional)
        </label>
        <textarea
          rows={2}
          value={customerNotes}
          onChange={(e) => setCustomerNotes(e.target.value)}
          placeholder="e.g. Please show touchpad clickiness, keyboard backlight, and battery wear percentage."
          className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div className="pt-2">
        <label className="flex items-start gap-2 cursor-pointer text-[11px] text-slate-500 dark:text-slate-400">
          <input
            type="checkbox"
            checked={userConsentGiven}
            onChange={(e) => setUserConsentGiven(e.target.checked)}
            className="w-4 h-4 rounded text-primary mt-0.5"
          />
          <span>
            I consent to receive meeting link, reminders, and calendar details via WhatsApp & Email.
          </span>
        </label>
      </div>

      <button
        type="submit"
        disabled={loading || !userConsentGiven}
        className="w-full py-3.5 rounded-2xl bg-primary hover:bg-primary-hover text-white font-bold text-xs shadow-md transition-all mt-4"
      >
        {loading ? "Generating Secure Meeting Link..." : "Confirm & Book Video Demo"}
      </button>
    </form>
  );
}
