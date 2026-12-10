"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BrandLogo } from "./brand-logo";
import { ThemeToggle } from "./theme-toggle";
import { useCart } from "@/lib/cart-context";
import { useUserAuth } from "@/lib/user-auth-context";
import { tokens } from "@/styles/tokens";
import {
  Search,
  ShoppingCart,
  User,
  PhoneCall,
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  ShieldCheck,
  Laptop,
  Flame,
  Scale,
  Sparkles,
  HelpCircle,
  Tag,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

export function Header() {
  const router = useRouter();
  const { totalItems } = useCart();
  const { isLoggedIn, user } = useUserAuth();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [laptopsMegaOpen, setLaptopsMegaOpen] = useState(false);
  const [priceMegaOpen, setPriceMegaOpen] = useState(false);
  
  // Search state
  const [searchQuery, setSearchQuery] = useState("");
  const [searchBrand, setSearchBrand] = useState("all");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim() && searchBrand === "all") {
      router.push("/laptops");
      return;
    }
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("q", searchQuery.trim());
    if (searchBrand !== "all") params.set("brand", searchBrand);
    router.push(`/laptops?${params.toString()}`);
  };

  const priceBands = [
    { label: "Under ₹20,000", href: "/price/under-20000", badge: "Budget" },
    { label: "Under ₹25,000", href: "/price/under-25000", badge: "Popular" },
    { label: "Under ₹30,000", href: "/price/under-30000", badge: "Value" },
    { label: "Under ₹35,000", href: "/price/under-35000", badge: "Hot" },
    { label: "Under ₹40,000", href: "/price/under-40000", badge: "" },
    { label: "Under ₹50,000", href: "/price/under-50000", badge: "Pro" },
    { label: "Under ₹60,000", href: "/price/under-60000", badge: "" },
    { label: "Under ₹70,000", href: "/price/under-70000", badge: "" },
    { label: "Under ₹80,000", href: "/price/under-80000", badge: "Flagship" },
    { label: "Under ₹90,000", href: "/price/under-90000", badge: "Max" },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-200 border-b ${
          isScrolled
            ? "bg-white/95 dark:bg-[#07090F]/95 glass-header shadow-sm border-slate-200/80 dark:border-slate-800/80"
            : "bg-white dark:bg-[#07090F] border-slate-100 dark:border-slate-800/60"
        }`}
      >
        {/* Main Header Row */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">
            {/* Logo */}
            <div className="shrink-0">
              <BrandLogo size="md" />
            </div>

            {/* Desktop Search Bar with Product-Type Selector */}
            <form
              onSubmit={handleSearch}
              className="hidden md:flex flex-1 max-w-xl items-center relative border border-slate-200 dark:border-slate-700/80 rounded-full bg-slate-50 dark:bg-[#0E1A33] overflow-hidden focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-all"
            >
              <select
                aria-label="Filter laptops by brand"
                value={searchBrand}
                onChange={(e) => setSearchBrand(e.target.value)}
                className="bg-transparent pl-4 pr-2 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 border-r border-slate-200 dark:border-slate-700 focus:outline-none cursor-pointer"
              >
                <option value="all" className="dark:bg-slate-900">All Brands</option>
                <option value="dell" className="dark:bg-slate-900">Dell</option>
                <option value="hp" className="dark:bg-slate-900">HP</option>
                <option value="lenovo" className="dark:bg-slate-900">Lenovo</option>
                <option value="apple" className="dark:bg-slate-900">Apple</option>
                <option value="asus" className="dark:bg-slate-900">Gaming</option>
              </select>

              <input
                type="text"
                placeholder="Search models, specs (e.g. ThinkPad T480, 16GB RAM, i5)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent px-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
              />

              <button
                type="submit"
                aria-label="Search laptops"
                className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 transition-colors flex items-center justify-center shrink-0"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            {/* Quick Actions (Help Phone, Account, Cart, Theme Toggle, Mobile Menu) - Anchored to RIGHT */}
            <div className="flex items-center gap-2 sm:gap-4 shrink-0 ml-auto">
              {/* Phone help */}
              <a
                href={`tel:${tokens.brand.phone}`}
                className="hidden xl:flex items-center gap-2.5 text-left group"
              >
                <div className="w-9 h-9 rounded-full bg-primary/10 dark:bg-primary/20 text-primary flex items-center justify-center transition-transform group-hover:scale-105">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div className="text-xs">
                  <p className="text-slate-400 font-medium">How can we help?</p>
                  <p className="font-bold text-slate-800 dark:text-slate-200 group-hover:text-primary transition-colors">
                    {tokens.brand.phone}
                  </p>
                </div>
              </a>

              {/* Theme Toggle */}
              <ThemeToggle />

              {/* Account Link or Sign In */}
              {isLoggedIn && user ? (
                <Link
                  href="/account"
                  aria-label="User Account"
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-700/60"
                  title="My Account"
                >
                  <User className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span className="hidden sm:inline truncate max-w-[85px]">{user.name.split(' ')[0]}</span>
                </Link>
              ) : (
                <Link
                  href="/login"
                  aria-label="Sign In"
                  className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full text-xs font-bold text-primary hover:bg-primary/10 transition-colors border border-primary/30"
                  title="Sign In"
                >
                  <User className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline">Sign In</span>
                </Link>
              )}

              {/* Cart Drawer Link */}
              <Link
                href="/cart"
                aria-label="View Shopping Cart"
                className="relative inline-flex items-center justify-center w-8 h-8 sm:w-auto sm:px-3 sm:py-1.5 rounded-full bg-primary text-white hover:bg-primary-hover transition-colors font-semibold text-xs gap-1.5 shadow-sm"
              >
                <ShoppingCart className="w-4 h-4" />
                <span className="hidden sm:inline">Cart</span>
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 sm:static sm:top-0 sm:right-0 bg-accent text-slate-900 font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Hamburger - RIGHT SIDE */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                className="md:hidden inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Search Input */}
          <div className="md:hidden pb-3">
            <form onSubmit={handleSearch} className="flex items-center relative border border-slate-200 dark:border-slate-700 rounded-full bg-slate-50 dark:bg-[#0E1A33] overflow-hidden">
              <input
                type="text"
                placeholder="Search certified laptops..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent px-4 py-2 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
              />
              <button type="submit" aria-label="Search" className="bg-primary text-white p-2">
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Desktop Main Navigation Bar */}
        <nav className="hidden md:block bg-slate-50/80 dark:bg-[#0B1220]/80 border-t border-slate-100 dark:border-slate-800/60 text-xs font-semibold">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-11">
              <div className="flex items-center gap-4 lg:gap-6">
                <Link href="/" className="hover:text-primary transition-colors text-slate-700 dark:text-slate-300">
                  Home
                </Link>

                <Link
                  href="/brand/apple"
                  className="hover:text-primary transition-colors text-slate-700 dark:text-slate-300 whitespace-nowrap"
                >
                  Macbook
                </Link>

                {/* Mega Menu: Laptops */}
                <div
                  className="relative group py-2"
                  onMouseEnter={() => setLaptopsMegaOpen(true)}
                  onMouseLeave={() => setLaptopsMegaOpen(false)}
                >
                  <Link
                    href="/laptops"
                    className="flex items-center gap-1 hover:text-primary transition-colors text-slate-700 dark:text-slate-300"
                  >
                    <span>Laptops</span>
                    <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
                  </Link>

                  {/* Mega Menu Dropdown */}
                  {laptopsMegaOpen && (
                    <div className="absolute top-full left-0 w-[680px] bg-white dark:bg-[#0E1A33] shadow-xl border border-slate-200 dark:border-slate-700/80 rounded-2xl p-6 grid grid-cols-3 gap-6 z-50">
                      {/* Brands Column */}
                      <div>
                        <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-3">Browse by Brand</h4>
                        <ul className="space-y-2">
                          <li>
                            <Link href="/laptops" className="flex items-center justify-between text-slate-800 dark:text-slate-200 hover:text-primary">
                              <span>All Refurbished Laptops</span>
                              <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                            </Link>
                          </li>
                          <li>
                            <Link href="/brand/dell" className="flex items-center justify-between text-slate-800 dark:text-slate-200 hover:text-primary">
                              <span>Dell Latitude & XPS</span>
                              <span className="text-[10px] bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 px-1.5 py-0.5 rounded">Core i5/i7</span>
                            </Link>
                          </li>
                          <li>
                            <Link href="/brand/hp" className="flex items-center justify-between text-slate-800 dark:text-slate-200 hover:text-primary">
                              <span>HP EliteBook & ProBook</span>
                              <span className="text-[10px] bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 px-1.5 py-0.5 rounded">Aluminum</span>
                            </Link>
                          </li>
                          <li>
                            <Link href="/brand/lenovo" className="flex items-center justify-between text-slate-800 dark:text-slate-200 hover:text-primary">
                              <span>Lenovo ThinkPad T & X1</span>
                              <span className="text-[10px] bg-amber-50 dark:bg-amber-900/40 text-amber-600 dark:text-amber-400 px-1.5 py-0.5 rounded">Top Pick</span>
                            </Link>
                          </li>
                          <li>
                            <Link href="/brand/apple" className="flex items-center justify-between text-slate-800 dark:text-slate-200 hover:text-primary">
                              <span>Apple MacBook Air & Pro</span>
                              <span className="text-[10px] bg-purple-50 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400 px-1.5 py-0.5 rounded">Retina/M1</span>
                            </Link>
                          </li>
                        </ul>
                      </div>

                      {/* Use-Cases Column */}
                      <div>
                        <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-3">Shop by Use-Case</h4>
                        <ul className="space-y-2">
                          <li>
                            <Link href="/laptops?use=student" className="flex items-center justify-between text-slate-800 dark:text-slate-200 hover:text-primary">
                              <span>Students & Online Classes</span>
                            </Link>
                          </li>
                          <li>
                            <Link href="/laptops?use=coding" className="flex items-center justify-between text-slate-800 dark:text-slate-200 hover:text-primary">
                              <span>Coding & Development (16GB+)</span>
                            </Link>
                          </li>
                          <li>
                            <Link href="/laptops?use=business" className="flex items-center justify-between text-slate-800 dark:text-slate-200 hover:text-primary">
                              <span>Office & Remote Work</span>
                            </Link>
                          </li>
                          <li>
                            <Link href="/laptops?grade=A_PLUS" className="flex items-center justify-between text-slate-800 dark:text-slate-200 hover:text-primary">
                              <span>Grade A+ Like New Only</span>
                            </Link>
                          </li>
                        </ul>
                      </div>

                      {/* Featured Pick Card */}
                      <div className="bg-slate-50 dark:bg-[#12234A] rounded-xl p-4 flex flex-col justify-between border border-slate-100 dark:border-slate-700/60">
                        <div>
                          <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-accent text-slate-900">
                            Bestseller
                          </span>
                          <h5 className="font-bold text-sm text-slate-900 dark:text-white mt-2">
                            Dell Latitude 7490
                          </h5>
                          <p className="text-xs text-slate-500 dark:text-slate-300 mt-1 line-clamp-2">
                            Core i5 8th Gen, 16GB RAM, 512GB NVMe SSD with 1-Year Warranty.
                          </p>
                          <p className="text-sm font-black text-primary mt-2">₹23,999</p>
                        </div>
                        <Link
                          href="/laptops/dell-latitude-7490-i5-16gb-512gb"
                          className="mt-3 inline-flex items-center text-xs font-bold text-primary hover:underline gap-1"
                        >
                          View Laptop <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                {/* Gaming Laptop */}
                <Link
                  href="/gaming"
                  className="text-slate-700 dark:text-slate-300 hover:text-primary transition-colors whitespace-nowrap"
                >
                  Gaming laptop
                </Link>

                {/* Mega Menu: Shop by Price */}
                <div
                  className="relative group py-2"
                  onMouseEnter={() => setPriceMegaOpen(true)}
                  onMouseLeave={() => setPriceMegaOpen(false)}
                >
                  <button
                    type="button"
                    className="flex items-center gap-1 text-slate-700 dark:text-slate-300 hover:text-primary transition-colors focus:outline-none whitespace-nowrap"
                  >
                    <span>Shop by Price</span>
                    <ChevronDown className="w-3.5 h-3.5 transition-transform group-hover:rotate-180" />
                  </button>

                  {priceMegaOpen && (
                    <div className="absolute top-full left-0 w-80 bg-white dark:bg-[#0E1A33] shadow-xl border border-slate-200 dark:border-slate-700/80 rounded-2xl p-4 grid grid-cols-2 gap-2 z-50">
                      {priceBands.map((pb) => (
                        <Link
                          key={pb.href}
                          href={pb.href}
                          className="flex items-center justify-between p-2 rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-primary transition-colors"
                        >
                          <span>{pb.label}</span>
                          {pb.badge && (
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-primary/10 text-primary">
                              {pb.badge}
                            </span>
                          )}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link href="/blog" className="text-slate-700 dark:text-slate-300 hover:text-primary transition-colors">
                  Blog
                </Link>

                <Link
                  href="/sell-to-us"
                  className="text-slate-700 dark:text-slate-300 hover:text-primary transition-colors whitespace-nowrap"
                >
                  Sell To Us
                </Link>

                <Link
                  href="/bulk-order"
                  className="text-slate-700 dark:text-slate-300 hover:text-primary transition-colors whitespace-nowrap"
                >
                  Bulk Order
                </Link>

                <Link
                  href="/contact"
                  className="text-slate-700 dark:text-slate-300 hover:text-primary transition-colors whitespace-nowrap"
                >
                  Contact Us
                </Link>
              </div>

              {/* WhatsApp Quick Chat */}
              <div className="flex items-center gap-3">
                <a
                  href="https://wa.me/918920829542?text=Hello%20Neoatom%20Biztech%20Solutions%2C%20I%20want%20to%20inquire%20about%20refurbished%20laptops%20and%20request%20photos%20and%20video%20inspection."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-600 hover:text-white font-bold transition-all text-xs"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 md:hidden flex justify-end">
          <div className="w-4/5 max-w-sm bg-white dark:bg-[#07090F] h-full shadow-2xl p-6 overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
                <BrandLogo size="sm" />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-1 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Links */}
              <div className="py-4 space-y-3 text-sm font-semibold">
                <Link
                  href="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-slate-900 dark:text-white hover:text-primary"
                >
                  Home
                </Link>

                <Link
                  href="/brand/apple"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-slate-900 dark:text-white hover:text-primary"
                >
                  Macbook
                </Link>

                <Link
                  href="/laptops"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-slate-900 dark:text-white hover:text-primary"
                >
                  Laptops
                </Link>

                <div className="pl-3 space-y-2 border-l-2 border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                  <Link href="/brand/dell" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-primary">
                    Dell Latitude & XPS
                  </Link>
                  <Link href="/brand/hp" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-primary">
                    HP EliteBook Series
                  </Link>
                  <Link href="/brand/lenovo" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-primary">
                    Lenovo ThinkPad T & X1
                  </Link>
                  <Link href="/brand/apple" onClick={() => setMobileMenuOpen(false)} className="block py-1 hover:text-primary">
                    Apple MacBook Series
                  </Link>
                </div>

                <Link
                  href="/gaming"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-slate-900 dark:text-white hover:text-primary"
                >
                  Gaming laptop
                </Link>

                <div className="pt-2">
                  <p className="text-xs uppercase font-bold text-slate-400 mb-2">Shop by Price</p>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {priceBands.slice(0, 6).map((pb) => (
                      <Link
                        key={pb.href}
                        href={pb.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="py-1 px-2 rounded bg-slate-50 dark:bg-slate-800/60 hover:text-primary"
                      >
                        {pb.label}
                      </Link>
                    ))}
                  </div>
                </div>

                <Link
                  href="/blog"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-slate-900 dark:text-white hover:text-primary"
                >
                  Blog
                </Link>

                <Link
                  href="/sell-to-us"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-slate-900 dark:text-white hover:text-primary"
                >
                  Sell To Us
                </Link>

                <Link
                  href="/bulk-order"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-slate-900 dark:text-white hover:text-primary"
                >
                  Bulk Order
                </Link>

                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block py-2 text-slate-900 dark:text-white hover:text-primary"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Mobile Footer in drawer */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <a
                href={`tel:${tokens.brand.phone}`}
                className="flex items-center justify-center gap-2 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-900 dark:text-white"
              >
                <PhoneCall className="w-3.5 h-3.5 text-primary" />
                Call {tokens.brand.phone}
              </a>
              <a
                href={`https://wa.me/918920829542?text=${encodeURIComponent("Hi Neoatom Biztech Solutions, I have a query regarding refurbished laptops.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2 rounded-xl bg-emerald-600 text-xs font-bold text-white"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Sticky Quick Bar (Call, WhatsApp, Cart) - Section 0.2 */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#07090F]/95 glass-header border-t border-slate-200 dark:border-slate-800 px-4 py-2.5 flex items-center justify-around text-xs font-bold shadow-lg">
        <a
          href={`tel:${tokens.brand.phone}`}
          className="flex flex-col items-center gap-1 text-slate-700 dark:text-slate-300 hover:text-primary"
        >
          <PhoneCall className="w-4 h-4 text-primary" />
          <span>Call</span>
        </a>

        <a
          href={`https://wa.me/918920829542?text=${encodeURIComponent("Hello Neoatom Biztech, I would like to enquire about certified refurbished laptops.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 text-emerald-600 dark:text-emerald-400"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>

        <Link
          href="/laptops"
          className="flex flex-col items-center gap-1 text-slate-700 dark:text-slate-300 hover:text-primary"
        >
          <Laptop className="w-4 h-4 text-primary" />
          <span>Laptops</span>
        </Link>

        <Link
          href="/cart"
          className="relative flex flex-col items-center gap-1 text-slate-700 dark:text-slate-300 hover:text-primary"
        >
          <ShoppingCart className="w-4 h-4 text-primary" />
          <span>Cart</span>
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-2 bg-accent text-slate-900 text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
              {totalItems}
            </span>
          )}
        </Link>
      </div>
    </>
  );
}
