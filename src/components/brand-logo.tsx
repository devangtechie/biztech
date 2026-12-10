import React from "react";
import Link from "next/link";

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  size?: "sm" | "md" | "lg";
}

export function BrandLogo({ className = "", showTagline = true, size = "md" }: LogoProps) {
  const iconSizes = {
    sm: "w-7 h-7",
    md: "w-9 h-9",
    lg: "w-11 h-11",
  };

  const titleSizes = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  };

  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 group select-none ${className}`}>
      {/* Original Geometric Neoatom Symbol */}
      <div className={`relative ${iconSizes[size]} flex items-center justify-center shrink-0`}>
        <svg
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full text-primary transition-transform duration-300 group-hover:scale-105"
        >
          {/* Subtle Outer Glow Orbit */}
          <circle cx="22" cy="22" r="20" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.25" strokeDasharray="3 3" />
          
          {/* Angled Energy Orbits */}
          <ellipse
            cx="22"
            cy="22"
            rx="19"
            ry="7.5"
            transform="rotate(-30 22 22)"
            stroke="currentColor"
            strokeWidth="2"
            className="text-primary"
          />
          <ellipse
            cx="22"
            cy="22"
            rx="19"
            ry="7.5"
            transform="rotate(30 22 22)"
            stroke="currentColor"
            strokeWidth="2"
            className="text-primary"
          />
          
          {/* Nucleus Core with Amber Accent */}
          <circle cx="22" cy="22" r="5" fill="currentColor" className="text-primary" />
          <circle cx="22" cy="22" r="2.5" fill="#FF9F1C" />
          
          {/* Quantum Particle Nodes */}
          <circle cx="6" cy="13" r="2" fill="#FF9F1C" />
          <circle cx="38" cy="31" r="2" fill="#FF9F1C" />
        </svg>
      </div>

      <div className="flex flex-col">
        <span className={`font-black tracking-tight leading-none ${titleSizes[size]} text-slate-900 dark:text-white`}>
          NEO<span className="text-primary">ATOM</span>
        </span>
        {showTagline && (
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 dark:text-slate-400 mt-0.5">
            Biztech Solutions
          </span>
        )}
      </div>
    </Link>
  );
}
