import React from "react";
import Link from "next/link";
import { BrandLogo } from "./brand-logo";
import { ThemeToggle } from "./theme-toggle";
import { tokens } from "@/styles/tokens";
import {
  MapPin,
  Phone,
  Mail,
  ExternalLink,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#181818] text-white pt-12 pb-6 text-sm border-t border-[#2a2a2a] transition-colors">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 4-Column Grid matching ezyrefurb structure */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-12">
          {/* COLUMN 1: ABOUT */}
          <div className="space-y-4">
            <div className="pt-1">
              <BrandLogo size="md" />
            </div>

            <p className="text-slate-300 text-[13px] leading-relaxed">
              Neoatom Biztech Solutions is a trusted online destination for certified refurbished business laptops in India at affordable prices. Every device is tested, repaired, cleaned &amp; certified to perform like new, backed by fast customer support, safe Pan-India express delivery, and a 3 to 12 Month warranty.
            </p>

            <div>
              <Link
                href="/about"
                className="text-white hover:text-[#23a746] font-semibold text-xs underline underline-offset-4 transition-colors"
              >
                Read More
              </Link>
            </div>
          </div>

          {/* COLUMN 2: QUICK LINKS */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-white tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <Link
                  href="/laptops"
                  className="text-slate-300 hover:text-white hover:underline transition-colors"
                >
                  Refurbished Laptops
                </Link>
              </li>
              <li>
                <Link
                  href="/price/under-25000"
                  className="text-slate-300 hover:text-white hover:underline transition-colors"
                >
                  Exclusive Offers
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-slate-300 hover:text-white hover:underline transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-slate-300 hover:text-white hover:underline transition-colors"
                >
                  FAQs
                </Link>
              </li>
              <li>
                <Link
                  href="/bulk-order"
                  className="text-slate-300 hover:text-white hover:underline transition-colors"
                >
                  Bulk Order
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs/latest-blogs"
                  className="text-slate-300 hover:text-white hover:underline transition-colors"
                >
                  Blogs
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3: CUSTOMER SERVICE */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-white tracking-wide">
              Customer Service
            </h4>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <Link
                  href="/policies/delivery-information"
                  className="text-slate-300 hover:text-white hover:underline transition-colors"
                >
                  Delivery Information
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/shipping-and-delivery"
                  className="text-slate-300 hover:text-white hover:underline transition-colors"
                >
                  Shipping &amp; Delivery Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/return-and-refund"
                  className="text-slate-300 hover:text-white hover:underline transition-colors"
                >
                  Refunds &amp; Returns Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/warranty"
                  className="text-slate-300 hover:text-white hover:underline transition-colors"
                >
                  Warranty Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/terms-and-conditions"
                  className="text-slate-300 hover:text-white hover:underline transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/policies/privacy"
                  className="text-slate-300 hover:text-white hover:underline transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 4: CONTACT US */}
          <div className="space-y-4">
            <h4 className="text-base font-bold text-white tracking-wide">
              Contact Us
            </h4>

            {/* Address */}
            <div className="flex items-start gap-3 text-[13px] text-slate-300">
              <MapPin className="w-5 h-5 text-[#23a746] shrink-0 mt-0.5" />
              <div>
                <a
                  href={tokens.brand.address.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline leading-relaxed block"
                >
                  {tokens.brand.address.line1}, {tokens.brand.address.area},<br />
                  {tokens.brand.address.city}, {tokens.brand.address.state} {tokens.brand.address.pincode}, India
                </a>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-3 text-[13px] text-slate-300">
              <Phone className="w-5 h-5 text-[#23a746] shrink-0" />
              <div>
                <a href={`tel:${tokens.brand.phone}`} className="hover:text-white hover:underline">
                  {tokens.brand.phone}
                </a>
                <span className="mx-2 text-slate-500">/</span>
                <a href="tel:9810000000" className="hover:text-white hover:underline">
                  98100 00000
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3 text-[13px] text-slate-300">
              <Mail className="w-5 h-5 text-[#23a746] shrink-0" />
              <div>
                <a
                  href={`mailto:${tokens.brand.email}`}
                  className="hover:text-white hover:underline truncate max-w-full block"
                >
                  {tokens.brand.email}
                </a>
              </div>
            </div>

            {/* Social Icons */}
            <div className="pt-2 flex items-center gap-3.5">
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                title="Facebook"
                className="w-8 h-8 rounded-full bg-[#262626] hover:bg-[#23a746] text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                className="w-8 h-8 rounded-full bg-[#262626] hover:bg-[#23a746] text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                title="YouTube"
                className="w-8 h-8 rounded-full bg-[#262626] hover:bg-[#23a746] text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814ZM9.545 15.568V8.432L15.818 12l-6.273 3.568Z" />
                </svg>
              </a>

              {/* Pinterest */}
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                title="Pinterest"
                className="w-8 h-8 rounded-full bg-[#262626] hover:bg-[#23a746] text-white flex items-center justify-center transition-colors"
              >
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.748-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24c6.624 0 11.99-5.367 11.99-11.987C24.007 5.367 18.641.001 12.017.001z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT BAR matching ezyrefurb layout */}
        <div className="border-t border-[#2a2a2a] pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-xs text-slate-400">
          <div className="space-y-1">
            <p>
              Copyright © {new Date().getFullYear()} {tokens.brand.legalName}. All rights reserved.
            </p>
            <p className="text-[11px] text-slate-500">
              {tokens.brand.gstinPlaceholder} | {tokens.brand.cinPlaceholder}
            </p>
            <p className="text-[11px] text-slate-400 font-medium">
              Design &amp; Developed by <span className="font-bold text-white">Stratum Dev Studio</span>
            </p>
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
