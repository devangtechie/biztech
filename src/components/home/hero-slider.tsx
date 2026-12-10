"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Sparkles, ShieldCheck, ArrowRight } from "lucide-react";

type Slide =
  | {
      id: number;
      type: "banner";
      title: string;
      href: string;
      desktopImg: string;
      mobileImg: string;
    }
  | {
      id: number;
      type: "content";
      badge: string;
      title: string;
      subtitle: string;
      ctaPrimary: { label: string; href: string };
      ctaSecondary: { label: string; href: string };
      image: string;
      accentTag: string;
    };

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slides: Slide[] = [
    // 1. Promotional Banner 1: Premium Laptops, Brighter Tomorrow (with Biztech box branding)
    {
      id: 1,
      type: "banner",
      title: "Premium Refurbished Laptops - Dell, ThinkPad, HP, MacBook",
      href: "/laptops",
      desktopImg: "/images/hero/slide-1-desktop.png",
      mobileImg: "/images/hero/slide-1-mobile.png",
    },
    // 2. Promotional Banner 2: Dell Latitude Special Deals
    {
      id: 2,
      type: "banner",
      title: "Business & Student Deals - Dell Latitude Certified Refurbished",
      href: "/brand/dell",
      desktopImg: "/images/hero/slide-2-desktop.png",
      mobileImg: "/images/hero/slide-2-mobile.jpg",
    },
    // 3. Promotional Banner 3: AMD Ryzen Series Powerhouse
    {
      id: 3,
      type: "banner",
      title: "AMD Ryzen Series High Performance Laptops",
      href: "/laptops?processor=AMD+Ryzen",
      desktopImg: "/images/hero/slide-ryzen-desktop.png",
      mobileImg: "/images/hero/slide-ryzen-mobile.jpg",
    },
    // 4. Promotional Banner 4: MacBook Series Non-Premium Prices
    {
      id: 4,
      type: "banner",
      title: "Premium MacBooks at Non-Premium Prices",
      href: "/macbook",
      desktopImg: "/images/hero/slide-mac-desktop.png",
      mobileImg: "/images/hero/slide-mac-mobile.png",
    },
    // 5. Original Value Slide 1: Enterprise Durability
    {
      id: 5,
      type: "content",
      badge: "India's Certified Refurbished Hub",
      title: "Enterprise Durability at Up to 70% Less",
      subtitle:
        "Certified business-class Dell Latitude, ThinkPad, and HP EliteBook laptops. Tested, sanitized, and backed by a 1-year service warranty.",
      ctaPrimary: { label: "Shop All Laptops", href: "/laptops" },
      ctaSecondary: { label: "Chat on WhatsApp", href: "https://wa.me/918920829542" },
      image:
        "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=1400&auto=format&fit=crop&q=80",
      accentTag: "1-Year Warranty Included",
    },
    // 6. Original Value Slide 2: WhatsApp Video Inspection
    {
      id: 6,
      type: "content",
      badge: "WhatsApp Video Verification",
      title: "Inspect Your Laptop Live on WhatsApp Video",
      subtitle:
        "Don't buy blind. Our technician connects on a WhatsApp video call to show the screen, keyboard, ports, serial number, and battery health before dispatch.",
      ctaPrimary: { label: "Chat on WhatsApp", href: "https://wa.me/918920829542" },
      ctaSecondary: { label: "Explore Inventory", href: "/laptops" },
      image:
        "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=1400&auto=format&fit=crop&q=80",
      accentTag: "100% Pre-Dispatch Inspection",
    },
    // 7. Original Value Slide 3: ThinkPad T-Series for Developers
    {
      id: 7,
      type: "content",
      badge: "Student & Developer Special",
      title: "ThinkPad T-Series: The Gold Standard for Code",
      subtitle:
        "Unmatched tactile keyboard ergonomics, dual-battery bridge systems, and military-grade durability starting from ₹22,999.",
      ctaPrimary: { label: "Browse ThinkPads", href: "/brand/lenovo" },
      ctaSecondary: { label: "Laptops Under ₹25k", href: "/price/under-25000" },
      image:
        "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1400&auto=format&fit=crop&q=80",
      accentTag: "Flat ₹500 Off Prepaid: BIZ500",
    },
  ];

  // Auto-play timer (transitions every 5 seconds, pauses when user hovers)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  // Touch / Swipe support for mobile devices
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 50) {
      nextSlide();
    } else if (diff < -50) {
      prevSlide();
    }
    touchStartX.current = null;
  };

  return (
    <div
      className="relative w-full max-w-[1400px] mx-auto px-2 sm:px-4 lg:px-6 my-2 sm:my-4 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl shadow-lg border border-slate-200 dark:border-slate-800 bg-[#0E1A33]">
        {/* Slides Track */}
        <div className="relative w-full aspect-[1/1] sm:aspect-[2.5/1] lg:aspect-[3/1]">
          {slides.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-in-out ${
                  isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                {slide.type === "banner" ? (
                  /* Graphic Marketing Banner Slide */
                  <Link
                    href={slide.href}
                    className="block relative w-full h-full focus:outline-none"
                    tabIndex={isActive ? 0 : -1}
                  >
                    <picture className="w-full h-full block">
                      <source media="(max-width: 639.98px)" srcSet={slide.mobileImg} />
                      <img
                        src={slide.desktopImg}
                        alt={slide.title}
                        className="w-full h-full object-cover object-center"
                        loading={index === 0 ? "eager" : "lazy"}
                      />
                    </picture>
                  </Link>
                ) : (
                  /* Value Proposition / Overlay Content Slide */
                  <div className="relative w-full h-full flex items-center overflow-hidden">
                    {/* Background photo with cinematic dark gradient */}
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="absolute inset-0 w-full h-full object-cover object-center"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 sm:via-slate-950/80 to-slate-950/40" />

                    {/* Foreground Content */}
                    <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 py-6 sm:py-10">
                      <div className="max-w-xl text-left">
                        {/* Slide Badge */}
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#23a746]/20 border border-[#23a746]/40 text-[#23a746] text-xs font-bold mb-2 sm:mb-3 backdrop-blur-sm">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{slide.badge}</span>
                        </div>

                        {/* Slide Title */}
                        <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
                          {slide.title}
                        </h2>

                        {/* Slide Subtitle */}
                        <p className="mt-2 sm:mt-3 text-xs sm:text-sm lg:text-base text-slate-300 leading-relaxed line-clamp-3 sm:line-clamp-none">
                          {slide.subtitle}
                        </p>

                        {/* CTA Buttons */}
                        <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-2.5 sm:gap-4">
                          <Link
                            href={slide.ctaPrimary.href}
                            tabIndex={isActive ? 0 : -1}
                            className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-[#23a746] hover:bg-[#1f933d] text-white font-bold text-xs sm:text-sm shadow-lg transition-transform hover:scale-105"
                          >
                            <span>{slide.ctaPrimary.label}</span>
                            <ArrowRight className="w-4 h-4" />
                          </Link>

                          <Link
                            href={slide.ctaSecondary.href}
                            tabIndex={isActive ? 0 : -1}
                            className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm backdrop-blur-sm border border-white/20 transition-colors"
                          >
                            <span>{slide.ctaSecondary.label}</span>
                          </Link>
                        </div>

                        {/* Accent Tag Banner */}
                        <div className="mt-3 sm:mt-5 flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                          <ShieldCheck className="w-4 h-4 text-[#23a746]" />
                          <span>{slide.accentTag}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Navigation Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous Slide"
          className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-all hover:scale-105"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next Slide"
          className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-black/70 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-all hover:scale-105"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Indicator Dots */}
        <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 sm:gap-2 bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Jump to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentSlide
                  ? "w-6 sm:w-8 bg-[#23a746]"
                  : "w-2 bg-white/50 hover:bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
