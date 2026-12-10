"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, Phone, Mail, User, MessageSquare } from "lucide-react";

export function ContactFormClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("Product Enquiry");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, subject, message }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setSubmitted(true);
      } else {
        alert(data.error || "Failed to send message. Please try again.");
      }
    } catch {
      alert("Network error sending inquiry.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="p-8 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 text-center shadow-sm py-16">
        <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 mx-auto flex items-center justify-center mb-4">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-black text-slate-900 dark:text-white">
          Message Sent Successfully!
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-md mx-auto">
          Thank you for reaching out, <strong>{name}</strong>. Our customer support desk at Nehru Place will reply via email or phone within 2-4 business hours.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setMessage("");
          }}
          className="mt-6 px-6 py-2.5 rounded-full bg-primary text-white text-xs font-bold"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm text-xs">
      <h3 className="text-base font-black text-slate-900 dark:text-white mb-1">
        Send Us an Online Inquiry
      </h3>
      <p className="text-slate-500 dark:text-slate-400 mb-6">
        Fill out the form below. We typically respond within 2 to 4 working hours.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
            Full Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Email Address *
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@domain.com"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
              Phone Number (10 Digits) *
            </label>
            <input
              type="tel"
              required
              pattern="[6-9][0-9]{9}"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 9811223344"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        <div>
          <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
            Subject *
          </label>
          <select
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
          >
            <option value="Product Enquiry" className="dark:bg-slate-900">Product / Model Availability Enquiry</option>
            <option value="Live Demo Assistance" className="dark:bg-slate-900">Live Video Demo Assistance</option>
            <option value="Warranty / Technical Support" className="dark:bg-slate-900">Warranty / Technical Support</option>
            <option value="Sell To Us Trade-In" className="dark:bg-slate-900">Sell To Us / Trade-in Enquiry</option>
            <option value="Billing & GST Invoice" className="dark:bg-slate-900">Billing & GST Invoice Claim</option>
          </select>
        </div>

        <div>
          <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
            Your Message *
          </label>
          <textarea
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us what laptop models or queries you need help with..."
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-transparent text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 rounded-2xl bg-primary hover:bg-primary-hover text-white font-bold text-xs shadow-md transition-all mt-4"
        >
          {loading ? "Sending Inquiry..." : "Submit Message to Nehru Place Desk"}
        </button>
      </form>
    </div>
  );
}
