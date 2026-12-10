import React from "react";
import { ContactFormClient } from "./contact-form-client";
import { tokens } from "@/styles/tokens";
import { MapPin, Phone, Mail, Clock, MessageCircle, ExternalLink, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Contact Us & Location Map | Nehru Place Hub",
  description: "Get in touch with Neoatom Biztech Solutions. Visit our Nehru Place center at B24 Deepali Building, New Delhi, or reach us via phone/WhatsApp at +91 89208 29542.",
};

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Heading */}
      <div className="max-w-3xl mb-12">
        <span className="text-xs font-bold uppercase tracking-wider text-primary">
          Customer Service & Location
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white mt-1 tracking-tight">
          We&apos;re Here to Help You
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Have a question about a refurbished laptop, warranty claim, or order status? Speak directly to our technical team in Nehru Place, New Delhi.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Contact Information & Google Map (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0E1A33] border border-slate-200 dark:border-slate-800 shadow-sm space-y-5 text-xs">
            <h3 className="text-base font-black text-slate-900 dark:text-white">
              Direct Contact Details
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 dark:text-white text-sm">
                    {tokens.brand.legalName}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 mt-1">
                    {tokens.brand.address.line1}, {tokens.brand.address.area}, {tokens.brand.address.city}, {tokens.brand.address.state} {tokens.brand.address.pincode}, India
                  </p>
                  <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                    Plus Code: {tokens.brand.address.plusCode} (28°32&apos;54.7&quot;N 77°15&apos;10.8&quot;E)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">Phone / Click-to-Call</p>
                  <a href={`tel:${tokens.brand.phone}`} className="font-bold text-sm text-slate-900 dark:text-white hover:text-primary">
                    {tokens.brand.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">WhatsApp Support Desk</p>
                  <a
                    href={`https://wa.me/918920829542?text=${encodeURIComponent("Hello Neoatom Biztech Solutions, I need assistance with refurbished laptops.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-sm text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    +91 89208 29542 (Instant Chat)
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">Customer Support Email</p>
                  <a href={`mailto:${tokens.brand.email}`} className="font-bold text-sm text-slate-900 dark:text-white hover:text-primary">
                    {tokens.brand.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-slate-400 text-[11px]">Working Hours</p>
                  <p className="font-bold text-slate-900 dark:text-white">
                    {tokens.brand.hours}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={tokens.brand.address.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors shadow-md"
              >
                <span>Open in Google Maps (Get Directions)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm bg-slate-100 dark:bg-slate-900 w-full min-h-[360px] h-[380px] relative">
            <iframe
              title="Neoatom Biztech Solutions Location Map"
              width="100%"
              height="100%"
              className="w-full h-full border-0 absolute inset-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${tokens.brand.address.coordinates.lat},${tokens.brand.address.coordinates.lng}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
            />
          </div>
        </div>

        {/* Right Column: Contact Inquiry Form (7 Cols) */}
        <div className="lg:col-span-7">
          <ContactFormClient />
        </div>
      </div>
    </div>
  );
}
