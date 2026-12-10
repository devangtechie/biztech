"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "./theme-provider";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { resolvedTheme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className={`w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 animate-pulse ${className}`} />
    );
  }

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label="Toggle color theme"
      title={resolvedTheme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
      className={`relative inline-flex items-center justify-center w-9 h-9 rounded-full text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-primary hover:bg-primary/10 dark:hover:bg-primary/20 transition-all border border-slate-200 dark:border-slate-700/60 focus:outline-none focus:ring-2 focus:ring-primary ${className}`}
    >
      {resolvedTheme === "light" ? (
        <Moon className="w-4 h-4 transition-transform duration-200 hover:-rotate-12 text-slate-700" />
      ) : (
        <Sun className="w-4 h-4 transition-transform duration-200 hover:rotate-45 text-amber-400" />
      )}
    </button>
  );
}
